import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { BarChart3, Users, Mail, Search } from 'lucide-react'

interface WorkspacePageProps {
  params: Promise<{ workspaceId: string }>
}

export default async function WorkspacePage({ params }: WorkspacePageProps) {
  const { workspaceId } = await params
  const { userId }      = await auth()
  if (!userId) redirect('/sign-in')

  const [user, supabase] = await Promise.all([
    currentUser(),
    Promise.resolve(createServerSupabaseClient()),
  ])

  const { data: workspace } = await supabase
    .from('workspaces')
    .select('id, name, plan')
    .eq('id', workspaceId)
    .single()

  const firstName = user?.firstName ?? 'there'

  const stats = [
    { label: 'Leads Found',     value: '—', icon: Search,   color: 'from-blue-500 to-cyan-400'    },
    { label: 'Messages Sent',   value: '—', icon: Mail,     color: 'from-purple-500 to-blue-500'  },
    { label: 'Replies Received',value: '—', icon: BarChart3, color: 'from-cyan-500 to-teal-400'   },
    { label: 'Team Members',    value: '1', icon: Users,    color: 'from-violet-500 to-purple-400' },
  ]

  return (
    <div className="p-8">

      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-blue-400 mb-1">
          {workspace?.plan ?? 'free'} plan
        </p>
        <h1 className="text-3xl font-black tracking-tight">
          Welcome back, {firstName} 👋
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Here&apos;s what&apos;s happening in{' '}
          <span className="text-gray-300">{workspace?.name}</span>
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm p-5 flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
              <s.icon size={18} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-black">{s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state — prompt to start onboarding */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mx-auto mb-5 shadow-xl shadow-blue-600/20">
          <Search size={24} className="text-white" />
        </div>
        <h2 className="text-xl font-bold mb-2">Set up your first campaign</h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">
          Tell us about your SaaS and we&apos;ll build a full AI-powered outreach playbook for you.
        </p>
        <a
          href={`/dashboard/${workspaceId}/playbook/generate`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 font-semibold text-sm transition-all shadow-lg shadow-blue-600/20"
        >
          Generate Your Playbook
        </a>
      </div>
    </div>
  )
}
