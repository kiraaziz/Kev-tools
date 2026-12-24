import { cloneCollection } from "@/functions/cloneData"
import { createCollection, deleteCollection, updateCollection } from "@/functions/collection"
import { closeAllCollection } from "@/functions/collection/closeAllCollection"
import { workspaceState } from "@/store/workspaceState"
import { collectionType } from "@/types/collection"
import { useEffect, useState, useTransition } from "react"
import { toast } from "sonner"
import { useTabs } from "./useTabs"
import { createTab } from "@/functions/tabs/createTab"

export default function useCollection({
    collection
}: {
    collection?: collectionType
}) {

    const [open, setOpen] = useState(collection && collection.isOpen)
    const [pending, startTransition] = useTransition()
    const {
        activeWorkspace,
        reloadActiveWorkspace
    } = workspaceState()

    const { switchSelection } = useTabs()

    const handelCreateCollection = (documentName: string, Next?: () => void) => {

        if (!documentName) {
            toast.error("Please enter a name for your collection")
            return
        }

        startTransition(async () => {

            if (!activeWorkspace) return
            const existingNames = activeWorkspace.collection.map(item => item.name) || []
            let name = documentName
            let count = 1

            while (existingNames.includes(name)) {
                name = `${documentName} - ${count}`
                count++
            }

            await createCollection(name, activeWorkspace.id)

            reloadActiveWorkspace()
            Next && Next()
        })
    }


    const handleDeleteCollection = () => {
        if (!collection) return
        startTransition(async () => {
            await deleteCollection(collection.id)
            await reloadActiveWorkspace()
        })
    }

    const handleRenameCollection = (newCollectionName: string, Next?: () => void) => {
        if (!collection || !activeWorkspace) return

        if (!newCollectionName) {
            toast.error("Please enter a name for your collection")
            return
        }

        startTransition(async () => {

            await updateCollection(collection.id, { name: newCollectionName })
            await reloadActiveWorkspace()
            Next && Next()
        })
    }

    const handleClone = () => {
        if (!collection) return
        startTransition(async () => {
            const newCollection = await cloneCollection(collection.id)
            await reloadActiveWorkspace()

            if (newCollection) {
                switchSelection(newCollection.id, null)
            }
        })
    }


    const closeAll = () => {
        startTransition(async () => {
            activeWorkspace && await closeAllCollection(activeWorkspace.id, true)
            await reloadActiveWorkspace()
        })
    }

    const handelSyncOpenToDb = async (isOpen: boolean) => {
        collection && await updateCollection(collection.id, { isOpen }, true)
    }

    useEffect(() => {
        handelSyncOpenToDb(!!open)
    }, [open])

    useEffect(() => {
        collection && setOpen(collection.isOpen)
    }, [collection])

    return {
        handelCreateCollection,
        handleDeleteCollection,
        handleRenameCollection,
        closeAll,
        handleClone,

        pending,

        open,
        setOpen
    }
}
