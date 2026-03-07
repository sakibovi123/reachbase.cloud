import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import WorkspaceSidebar from './_components/WorkspaceSidebar'

interface WorkspaceLayoutProps {
  children: React.ReactNode
  params: Promise<{ workspaceId: string }>
}

export default async function WorkspaceLayout({ children, params }: WorkspaceLayoutProps) {
  const { workspaceId } = await params
  const { userId }      = await auth()

  if (!userId) redirect('/sign-in')

  const supabase = createServerSupabaseClient()

  // Verify this user actually belongs to this workspace
  const { data: membership, error } = await supabase
    .from('workspace_members')
    .select('role, workspace_id, workspaces(id, name, plan)')
    .eq('workspace_id', workspaceId)
    .eq('user_clerk_id', userId)
    .single()

  if (error || !membership) {
    // User is not a member of this workspace — send them to their own
    redirect('/dashboard')
  }

  const workspacesRaw = membership.workspaces as { id: string; name: string; plan: string }[] | null
  const workspace = workspacesRaw?.[0] ?? null

  return (
    <div className="flex h-screen bg-[#f8f8fa] overflow-hidden">
      <WorkspaceSidebar
        workspaceId={workspaceId}
        workspaceName={workspace?.name ?? 'Workspace'}
        userRole={membership.role as 'ADMIN' | 'MEMBER'}
      />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
