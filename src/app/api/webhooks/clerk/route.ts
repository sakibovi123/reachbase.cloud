import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { Webhook } from 'svix'
import { supabaseAdmin } from '@/lib/supabase/admin'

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

export async function POST(req: Request) {
  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET
  if (!webhookSecret) {
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 })
  }

  // Verify the webhook signature using svix
  const headerPayload = await headers()
  const svixId        = headerPayload.get('svix-id')
  const svixTimestamp = headerPayload.get('svix-timestamp')
  const svixSignature = headerPayload.get('svix-signature')

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: 'Missing svix headers' }, { status: 400 })
  }

  const payload = await req.text()
  const wh      = new Webhook(webhookSecret)

  let event: ClerkWebhookEvent
  try {
    event = wh.verify(payload, {
      'svix-id':        svixId,
      'svix-timestamp': svixTimestamp,
      'svix-signature': svixSignature,
    }) as ClerkWebhookEvent
  } catch {
    return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 })
  }

  // ── user.created → create workspace + add user as ADMIN ──────────────────
  if (event.type === 'user.created') {
    const { id: clerkUserId, email_addresses, first_name, last_name } = event.data

    const primaryEmail = email_addresses[0]?.email_address ?? ''
    const displayName  = [first_name, last_name].filter(Boolean).join(' ') || primaryEmail

    // Create the workspace
    const { data: workspace, error: wsError } = await supabaseAdmin
      .from('workspaces')
      .insert({
        name:           `${displayName}'s Workspace`,
        owner_clerk_id: clerkUserId,
        plan:           'free',
      })
      .select('id')
      .single()

    if (wsError || !workspace) {
      console.error('[webhook/clerk] Failed to create workspace:', wsError)
      return NextResponse.json({ error: 'Failed to create workspace' }, { status: 500 })
    }

    // Add the user as ADMIN member
    const { error: memberError } = await supabaseAdmin
      .from('workspace_members')
      .insert({
        workspace_id:  workspace.id,
        user_clerk_id: clerkUserId,
        email:         primaryEmail,
        role:          'ADMIN',
      })

    if (memberError) {
      console.error('[webhook/clerk] Failed to add workspace member:', memberError)
      return NextResponse.json({ error: 'Failed to create workspace member' }, { status: 500 })
    }

    console.log(`[webhook/clerk] Created workspace ${workspace.id} for user ${clerkUserId}`)
    return NextResponse.json({ workspaceId: workspace.id }, { status: 201 })
  }

  // ── user.deleted → remove all workspace memberships ──────────────────────
  if (event.type === 'user.deleted') {
    const { id: clerkUserId } = event.data

    await supabaseAdmin
      .from('workspace_members')
      .delete()
      .eq('user_clerk_id', clerkUserId)

    // Optionally delete workspaces the user owns (cascade removes members too)
    await supabaseAdmin
      .from('workspaces')
      .delete()
      .eq('owner_clerk_id', clerkUserId)

    return NextResponse.json({ deleted: true })
  }

  return NextResponse.json({ received: true })
}
