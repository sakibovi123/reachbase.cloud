import { Router } from 'express'
import { Webhook } from 'svix'
import { supabaseAdmin } from '../lib/supabase.js'

const router = Router()

// ── Types ──────────────────────────────────────────────────────────

type ClerkUserCreatedEvent = {
  type: 'user.created'
  data: {
    id: string
    email_addresses: Array<{ email_address: string; id: string }>
    first_name: string | null
    last_name: string | null
  }
}

type ClerkUserDeletedEvent = {
  type: 'user.deleted'
  data: {
    id: string
    deleted: boolean
  }
}

type ClerkWebhookEvent = ClerkUserCreatedEvent | ClerkUserDeletedEvent

/**
 * POST /api/webhooks/clerk
 * Handles Clerk webhook events (raw body — parsed by express.raw in app.ts).
 */
router.post('/clerk', async (req, res, next) => {
  try {
    const webhookSecret = process.env.CLERK_WEBHOOK_SECRET
    if (!webhookSecret) {
      res.status(500).json({ error: 'Webhook secret not configured' })
      return
    }

    const svixId = req.headers['svix-id'] as string
    const svixTimestamp = req.headers['svix-timestamp'] as string
    const svixSignature = req.headers['svix-signature'] as string

    if (!svixId || !svixTimestamp || !svixSignature) {
      res.status(400).json({ error: 'Missing svix headers' })
      return
    }

    const payload = req.body.toString()
    const wh = new Webhook(webhookSecret)

    let event: ClerkWebhookEvent
    try {
      event = wh.verify(payload, {
        'svix-id': svixId,
        'svix-timestamp': svixTimestamp,
        'svix-signature': svixSignature,
      }) as ClerkWebhookEvent
    } catch {
      res.status(400).json({ error: 'Invalid webhook signature' })
      return
    }

    // ── user.created ──────────────────────────────────────────────
    if (event.type === 'user.created') {
      const {
        id: clerkUserId,
        email_addresses,
        first_name,
        last_name,
      } = event.data
      const primaryEmail = email_addresses[0]?.email_address ?? ''
      const displayName =
        [first_name, last_name].filter(Boolean).join(' ') || primaryEmail

      // Upsert the user row
      const { error: userError } = await supabaseAdmin
        .from('users')
        .upsert(
          {
            id: clerkUserId,
            first_name: first_name ?? '',
            last_name: last_name ?? '',
            email: primaryEmail,
          },
          { onConflict: 'id' }
        )

      if (userError) {
        console.error('[webhook/clerk] Failed to create user:', userError)
        res.status(500).json({ error: 'Failed to create user' })
        return
      }

      // Create workspace
      const { data: workspace, error: wsError } = await supabaseAdmin
        .from('workspaces')
        .insert({
          name: `${displayName}'s Workspace`,
          owner_clerk_id: clerkUserId,
          user_id: clerkUserId,
          plan: 'free',
        })
        .select('id')
        .single()

      if (wsError || !workspace) {
        console.error('[webhook/clerk] Failed to create workspace:', wsError)
        res.status(500).json({ error: 'Failed to create workspace' })
        return
      }

      // Add user as ADMIN
      const { error: memberError } = await supabaseAdmin
        .from('workspace_members')
        .insert({
          workspace_id: workspace.id,
          user_clerk_id: clerkUserId,
          email: primaryEmail,
          role: 'ADMIN',
        })

      if (memberError) {
        console.error(
          '[webhook/clerk] Failed to add workspace member:',
          memberError
        )
        res
          .status(500)
          .json({ error: 'Failed to create workspace member' })
        return
      }

      console.log(
        `[webhook/clerk] Created workspace ${workspace.id} for user ${clerkUserId}`
      )
      res.status(201).json({ workspaceId: workspace.id })
      return
    }

    // ── user.deleted ──────────────────────────────────────────────
    if (event.type === 'user.deleted') {
      const { id: clerkUserId } = event.data

      await supabaseAdmin
        .from('workspace_members')
        .delete()
        .eq('user_clerk_id', clerkUserId)

      await supabaseAdmin
        .from('workspaces')
        .delete()
        .eq('owner_clerk_id', clerkUserId)

      await supabaseAdmin.from('users').delete().eq('id', clerkUserId)

      res.json({ deleted: true })
      return
    }

    res.json({ received: true })
  } catch (err) {
    next(err)
  }
})

export default router
