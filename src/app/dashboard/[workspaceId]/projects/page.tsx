import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import ProjectsTable from './_components/ProjectsTable'

interface ProjectsPageProps {
  params: Promise<{ workspaceId: string }>
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { workspaceId } = await params
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const supabase = createServerSupabaseClient()

  const { data: projects } = await supabase
    .from('products')
    .select('*')
    .eq('workspace_id', workspaceId)
    .order('created_at', { ascending: false })

  return (
    <div className="p-8">
      <ProjectsTable
        projects={projects ?? []}
        workspaceId={workspaceId}
      />
    </div>
  )
}
