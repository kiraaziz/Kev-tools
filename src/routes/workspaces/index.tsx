import Loader from '@/components/global/Loader'
import { Button } from '@/components/ui/button'
import WorkspaceRecord from '@/components/workspace/WorkspaceRecord'
import useWorkspace from '@/hooks/useWorkspace'
import { workspaceState } from '@/store/workspaceState'
import { ArrowLeft02Icon, DashboardSquare01Icon, EllipsisVerticalIcon, PlusFreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/workspaces/')({
  component: RouteComponent,
})

function RouteComponent() {

  const { handleCreateWorkspace, pending } = useWorkspace({})
  const { loadingWorkspace, workspace } = workspaceState()

  if (loadingWorkspace) return <div className='flex items-center justify-center h-full w-full'>
    <Loader />
  </div>

  return <div>
    <div className='flex items-center justify-between p-3'>
      <div className='flex items-center justify-center gap-1.5'>
        <Button variant="ghost">
          <HugeiconsIcon icon={ArrowLeft02Icon} />
        </Button>
        <h1>Workspaces</h1>
      </div>
      <Button disabled={pending} onClick={() => handleCreateWorkspace("Untitled workspace")}>
        <HugeiconsIcon icon={PlusFreeIcons} />
        Create Workspace
      </Button>
    </div>
    {workspace.map((w) => (
      <WorkspaceRecord w={w} />
    ))}
  </div>
}
