import Loader from '@/components/global/Loader'
import { Button } from '@/components/ui/button'
import { useWorkspace } from '@/store/workspaceState'
import { DashboardSquare01Icon, EllipsisVerticalIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/workspaces/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { loadingWorkspace, workspace, setActiveWorkspace, reloadWorkspace } = useWorkspace()

  if (loadingWorkspace) return <div className='flex items-center justify-center h-full w-full'>
    <Loader />
  </div>

  return <div>
    {[...workspace, ...workspace].map((w) => (
      <div className='p-3 border-b flex items-center justify-between'>
        <div className='flex items-center justify-center gap-2'>
          <HugeiconsIcon icon={DashboardSquare01Icon} />
          <h1 className='text-foreground/80'>{w.name}</h1>
        </div>
        <Button size="icon" variant="ghost">
          <HugeiconsIcon icon={EllipsisVerticalIcon} />
        </Button>
      </div>
    ))}
  </div>
}
