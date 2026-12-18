import Loader from '@/components/global/Loader'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import CollectionList from '@/components/workspace/CollectionList'
import { useWorkspace } from '@/store/workspaceState'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useTransition } from 'react'

export const Route = createFileRoute('/space/$spaceId')({
  component: RouteComponent,
})

function RouteComponent() {

  const [pending, startTransition] = useTransition()

  const { spaceId } = Route.useParams()
  const { setActiveWorkspace } = useWorkspace()

  useEffect(() => {
    startTransition(async () => {
      await setActiveWorkspace(Number(spaceId))
    })
  }, [spaceId])

  return <div className='h-full w-full'>
    <ResizablePanelGroup orientation="horizontal">
      <ResizablePanel minSize={250} maxSize={500} defaultSize={280} className='overflow-auto'>
        {pending ? <div className='h-full w-full flex items-center justify-center'>
          <Loader />
        </div> : <CollectionList />}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>
}
