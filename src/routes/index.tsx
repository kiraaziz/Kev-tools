import { workspaceState } from "@/store/workspaceState"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute('/')({
    component: RouteComponent,
})

function RouteComponent() {

    const {
        selectedCollection,
        selectedDocument,
        activeWorkspace
    } = workspaceState()

    return <div className="flex items-center justify-center h-full w-full">
        collection :        {JSON.stringify(selectedCollection)}
        <br />
        document:  {JSON.stringify(selectedDocument)}
        <br />
        {activeWorkspace?.savedState}
    </div>
}
