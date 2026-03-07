import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { Calendar } from 'lucide-react'
import StatsCards from './_components/StatsCards'
import WelcomeCard from './_components/WelcomeCard'
import PerformanceChart from './_components/PerformanceChart'
import CurrentTasks from './_components/CurrentTasks'
import {
  ProductivityScore,
  WeeklyActivity,
  TaskCompletionTrend,
} from './_components/RightPanelCharts'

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

  const today = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="p-8">

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Hello, {firstName}
          </h1>
          <p className="text-sm text-gray-400">
            Track team progress here. You almost reach a goal!
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>{today}</span>
          <Calendar size={16} className="text-gray-400" />
        </div>
      </div>

      <WelcomeCard />

      {/* Stats Cards — full width */}
      <div className="mb-8">
        <StatsCards />
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Left column — 2/3 */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          <PerformanceChart />
          <CurrentTasks />
        </div>

        {/* Right column — 1/3 */}
        <div className="flex flex-col gap-6">
          <ProductivityScore />
          <WeeklyActivity />
          <TaskCompletionTrend />
        </div>

      </div>
    </div>
  )
}
