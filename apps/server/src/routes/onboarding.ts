import { Router } from 'express'
import { clerkClient } from '@clerk/express'
import { clerkMiddleware } from '../lib/clerk.js'
import { requireUser } from '../middleware/require-user.js'
import { supabaseAdmin } from '../lib/supabase.js'

const router = Router()

/**
 * POST /api/onboarding/setup-workspace
 *
 * Ensures the authenticated user has a workspace.
 * - If one already exists → returns it.
 * - If not → creates workspace + ADMIN membership on the fly.
 */
router.post(
  '/setup-workspace',
  clerkMiddleware(),
  requireUser,
  async (req, res, next) => {
    try {
      const userId = (req as any).userId as string

      // 1. Check if a workspace already exists for this user
      const { data: existing } = await supabaseAdmin
        .from('workspace_members')
        .select('workspace_id')
        .eq('user_clerk_id', userId)
        .order('created_at', { ascending: true })
        .limit(1)
        .single()

      if (existing) {
        res.json({ workspaceId: existing.workspace_id })
        return
      }

      // 2. Fetch user info from Clerk
      const user = await clerkClient.users.getUser(userId)
      const displayName =
        [user.firstName, user.lastName].filter(Boolean).join(' ') ||
        user.emailAddresses?.[0]?.emailAddress ||
        'My Workspace'
      const primaryEmail = user.emailAddresses?.[0]?.emailAddress ?? ''

      // 3. Upsert the user row first (required by workspaces.user_id FK)
      const { error: userError } = await supabaseAdmin
        .from('users')
        .upsert(
          {
            id: userId,
            first_name: user.firstName ?? '',
            last_name: user.lastName ?? '',
            email: primaryEmail,
          },
          { onConflict: 'id' }
        )

      if (userError) {
        console.error('[setup-workspace] Failed to create user:', userError)
        res.status(500).json({ error: 'Failed to create user' })
        return
      }

      // 4. Create the workspace
      const { data: workspace, error: wsError } = await supabaseAdmin
        .from('workspaces')
        .insert({
          name: `${displayName}'s Workspace`,
          owner_clerk_id: userId,
          user_id: userId,
          plan: 'free',
        })
        .select('id')
        .single()

      if (wsError || !workspace) {
        console.error('[setup-workspace] Failed to create workspace:', wsError)
        res.status(500).json({ error: 'Failed to create workspace' })
        return
      }

      // 5. Add the user as ADMIN
      const { error: memberError } = await supabaseAdmin
        .from('workspace_members')
        .insert({
          workspace_id: workspace.id,
          user_clerk_id: userId,
          email: primaryEmail,
          role: 'ADMIN',
        })

      if (memberError) {
        console.error('[setup-workspace] Failed to add member:', memberError)
        res.status(500).json({ error: 'Failed to add workspace member' })
        return
      }

      console.log(
        `[setup-workspace] Created workspace ${workspace.id} for user ${userId}`
      )
      res.status(201).json({ workspaceId: workspace.id })
    } catch (err) {
      next(err)
    }
  }
)

export default router
