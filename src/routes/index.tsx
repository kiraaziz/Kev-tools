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
    } = workspaceState()

    if (!selectedCollection && !selectedDocument) return <WorkspaceList />

    return <div className="flex items-center justify-center h-full w-full">

    </div>
}
