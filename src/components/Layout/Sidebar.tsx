import { useEffect, useTransition } from "react";
import Loader from "../global/Loader";
import { workspaceState } from "@/store/workspaceState";
import CollectionList from "../Collections/CollectionsList";

export default function Sidebar() {

      const [pending, startTransition] = useTransition()
      const { setActiveWorkspace, selectedWorkspaceId } = workspaceState()
    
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
