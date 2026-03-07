import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import ProjectsTable from './_components/ProjectsTable'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003'

interface ProjectsPageProps {
  params: Promise<{ workspaceId: string }>
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { workspaceId } = await params
  const { userId, getToken } = await auth()
  if (!userId) redirect('/sign-in')

  const token = await getToken()

  const res = await fetch(
    `${API_URL}/api/projects?workspace_id=${workspaceId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    }
  )

  const data = res.ok ? await res.json() : { projects: [] }

  return (
    <div className="p-8">
      <ProjectsTable
        projects={data.projects ?? []}
        workspaceId={workspaceId}
      />
    </div>
  )
}
