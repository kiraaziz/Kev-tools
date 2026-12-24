import Loader from "@/components/global/Loader"
import OpenDocument from "@/components/Playground/OpenDocument"
import OpenTabs from "@/components/Playground/OpenTabs"
import WorkspaceList from "@/components/Workspace/WorkspaceList"
import { workspaceState } from "@/store/workspaceState"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute('/')({
    component: RouteComponent,
})

function RouteComponent() {

    const {
        selectedCollection,
        selectedDocument,
        loadingWorkspace
    } = workspaceState()

    if (loadingWorkspace) return <div className='flex items-center justify-center h-full w-full'>
        <Loader />
    </div>


    if (!selectedCollection && !selectedDocument) return <WorkspaceList />

    return <div className=" h-full flex flex-col">
        <OpenTabs />
        <div className="flex-1 overflow-auto">
            <OpenDocument />
        </div>
    </div>
}
