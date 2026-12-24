import { Button } from '@/components/ui/button'
import WorkspaceRecord from '@/components/Workspace/WorkspaceRecord'
import useWorkspace from '@/hooks/useWorkspace'
import { workspaceState } from '@/store/workspaceState'
import { PlusFreeIcons } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'


export default function WorkspaceList() {

  const { handleCreateWorkspace, pending } = useWorkspace({})
  const { workspace } = workspaceState()

  return <div>
    <div className='flex items-center justify-between p-3'>
      <div className='flex items-center justify-center gap-1.5'>
        <h1>Workspaces</h1>
      </div>
      <Button disabled={pending} onClick={() => handleCreateWorkspace("Untitled workspace")}>
        <HugeiconsIcon icon={PlusFreeIcons} />
        Create Workspace
      </Button>
    </div>
    <div className='w-full border-t' />
    {workspace.map((w) => (
      <WorkspaceRecord w={w} />
    ))}
  </div>
}
