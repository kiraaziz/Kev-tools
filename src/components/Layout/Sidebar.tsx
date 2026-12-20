import { useEffect, useTransition } from "react";
import Loader from "../global/Loader";
import CollectionList from "../workspace/CollectionList";
import { useWorkspace } from "@/store/workspaceState";

export default function Sidebar() {

      const [pending, startTransition] = useTransition()
      const { setActiveWorkspace, selectedWorkspaceId } = useWorkspace()
    
      useEffect(() => {
        startTransition(async () => {
          await setActiveWorkspace(Number(selectedWorkspaceId))
        })
      }, [selectedWorkspaceId])

    return (
        <>
            {pending ? <div className='h-full w-full flex items-center justify-center'>
                <Loader />
            </div> : <CollectionList />}
        </>
    )
}
