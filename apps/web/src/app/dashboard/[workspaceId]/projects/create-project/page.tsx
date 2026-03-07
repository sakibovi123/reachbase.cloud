import CreateProjectWizard from './_components/CreateProjectWizard'

interface CreateProjectPageProps {
  params: Promise<{ workspaceId: string }>
}

export default async function CreateProjectPage({ params }: CreateProjectPageProps) {
  const { workspaceId } = await params

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <CreateProjectWizard workspaceId={workspaceId} />
    </div>
  )
}
