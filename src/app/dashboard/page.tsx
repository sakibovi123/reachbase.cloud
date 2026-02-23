import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'

/**
 * /dashboard — resolves the current user's workspace and redirects.
 * Clerk middleware already guarantees the user is authenticated by this point.
 */
export default async function DashboardIndexPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/sign-in')
  }

  const supabase = createServerSupabaseClient()

  // Find the first workspace this user belongs to (they are always ADMIN of their own)
  const { data: membership, error } = await supabase
    .from('workspace_members')
    .select('workspace_id')
    .eq('user_clerk_id', userId)
    .order('created_at', { ascending: true })
    .limit(1)
    .single()

  if (error || !membership) {
    // Workspace hasn't been created yet.
    // Most common cause: Clerk webhook not configured or Supabase migration not run.
    console.warn('[/dashboard] No workspace found for user', userId, error?.message)
    redirect('/dashboard/loading')
  }

  redirect(`/dashboard/${membership.workspace_id}`)
}
