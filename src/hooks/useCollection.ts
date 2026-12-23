import { createCollection, deleteCollection, updateCollection } from "@/functions/collection"
import { closeAllCollection } from "@/functions/collection/closeAllCollection"
import { createDocument } from "@/functions/document"
import { getWorkspaceDetails } from "@/functions/workspace"
import { workspaceState } from "@/store/workspaceState"
import { useEffect, useState, useTransition } from "react"
import { toast } from "sonner"

export default function useCollection({ collection }: { collection?: NonNullable<Awaited<ReturnType<typeof getWorkspaceDetails>>>["collection"][number] }) {

    const [pending, startTransition] = useTransition()
    const { activeWorkspace, reloadActiveWorkspace } = workspaceState()

    const [open, setOpen] = useState(collection && collection.isOpen)

    useEffect(() => {
        collection && setOpen(collection.isOpen)
    }, [collection])

    const handelSyncOpenToDb = async (isOpen: boolean) => {
        collection && await updateCollection(collection.id, { isOpen }, true)
    }

    const closeAll = () => {
        startTransition(async () => {
            activeWorkspace && await closeAllCollection(activeWorkspace.id, true)
            await reloadActiveWorkspace()
        })
    }

    useEffect(() => {
        handelSyncOpenToDb(!!open)
    }, [open])

    const handelCreateCollection = (documentName: string, Next?: () => void) => {

        if (!documentName) {
            toast.error("Please enter a name for your collection")
            return
        }

        startTransition(async () => {

            if (!activeWorkspace) return
            const existingNames = activeWorkspace?.collection.map(item => item.name) || []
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

    const handleCreateDocument = (documentName: string, Next?: () => void) => {

        if (!collection) return
        if (!documentName) {
            toast.error("Please enter a name for your document")
            return
        }

        startTransition(async () => {

            if (!activeWorkspace) return
            const existingNames = collection?.document.map(item => item.name) || []
            let name = documentName
            let count = 1

            while (existingNames.includes(name)) {
                name = `${documentName} - ${count}`
                count++
            }

            await createDocument(name, collection?.id)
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

    const handleRenameCollection = (newWorkspaceName: string, Next?: () => void) => {
        if (!collection || !activeWorkspace) return

        if (!newWorkspaceName) {
            toast.error("Please enter a name for your workspace")
            return
        }

        startTransition(async () => {

            const existingNames = activeWorkspace.collection.filter((c) => c.id !== collection.id).map(item => item.name)
            let name = newWorkspaceName
            let count = 1

            while (existingNames.includes(name)) {
                name = `${newWorkspaceName} - ${count}`
                count++
            }

            await updateCollection(collection.id, { name })
            await reloadActiveWorkspace()
            Next && Next()
        })
    }


    const handleClone = () => toast.info("Not ready yet")

    return {
        handelCreateCollection,
        handleCreateDocument,
        handleDeleteCollection,
        handleRenameCollection,
        handleClone,

        pending,
        closeAll,

        open,
        setOpen
    }
}
