import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { Settings, Users, Shield } from 'lucide-react'

interface SettingsPageProps {
  params: Promise<{ workspaceId: string }>
}

export default async function SettingsPage({ params }: SettingsPageProps) {
  const { workspaceId } = await params
  const { userId }      = await auth()
  if (!userId) redirect('/sign-in')

  const supabase = createServerSupabaseClient()

  const [{ data: workspace }, { data: members }] = await Promise.all([
    supabase
      .from('workspaces')
      .select('id, name, plan, owner_clerk_id, created_at')
      .eq('id', workspaceId)
      .single(),
    supabase
      .from('workspace_members')
      .select('id, user_clerk_id, email, role, created_at')
      .eq('workspace_id', workspaceId)
      .order('created_at', { ascending: true }),
  ])

  const currentMember = members?.find((m) => m.user_clerk_id === userId)
  const isAdmin       = currentMember?.role === 'ADMIN'

  return (
    <div className="p-8 max-w-3xl">

      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Settings size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight">Settings</h1>
          <p className="text-gray-500 text-sm">Manage your workspace</p>
        </div>
      </div>

      {/* Workspace info */}
      <section className="mb-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
          Workspace
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Name</span>
            <span className="text-sm font-semibold">{workspace?.name}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Plan</span>
            <span className="text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {workspace?.plan}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Workspace ID</span>
            <span className="text-xs text-gray-600 font-mono">{workspaceId}</span>
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <Users size={14} />
            Members ({members?.length ?? 0})
          </h2>
          {isAdmin && (
            <button
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/20 hover:bg-blue-600/30 transition-colors"
              disabled
              title="Invite members — coming soon"
            >
              Invite Member
            </button>
          )}
        </div>

        <div className="space-y-2">
          {members?.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold">
                  {member.email?.[0]?.toUpperCase() ?? '?'}
                </div>
                <div>
                  <p className="text-sm font-medium">{member.email ?? member.user_clerk_id}</p>
                  <p className="text-xs text-gray-600">
                    {member.user_clerk_id === userId ? 'You' : 'Member'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {member.role === 'ADMIN' && (
                  <Shield size={12} className="text-blue-400" />
                )}
                <span
                  className={`text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                    member.role === 'ADMIN'
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-white/[0.04] text-gray-500 border border-white/[0.08]'
                  }`}
                >
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
