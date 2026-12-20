import Loader from "@/components/global/Loader"
// import { useWorkspace } from "@/store/workspaceState"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useEffect } from "react"

export const Route = createFileRoute('/')({
    component: RouteComponent,
})

function RouteComponent() {

    // const navigation = useNavigate()
    // const { workspace } = useWorkspace()

    // useEffect(() => {
    //     if(workspace.length > 0) {
    //         navigation({to: "/space/$spaceId", params: {spaceId: workspace[0].id.toString()}})
    //     }
    // }, [workspace.length])


    return <div className="flex items-center justify-center h-full w-full">
        <Loader className="w-15!"/>
    </div>
}
