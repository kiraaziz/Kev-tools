import { createCollection, updateCollection } from "@/functions/collection"
import { createDocument } from "@/functions/document"
import { getWorkspaceDetails } from "@/functions/workspace"
import { workspaceState } from "@/store/workspaceState"
import { useEffect, useState, useTransition } from "react"
import { toast } from "sonner"

export default function useCollection({ collection }: { collection?: NonNullable<Awaited<ReturnType<typeof getWorkspaceDetails>>>["collection"][number] }) {

    const [pending, startTransition] = useTransition()
    const { activeWorkspace, reloadActiveWorkspace } = workspaceState()

    const [open, setOpen] = useState(collection && collection.isOpen)
    const handelSyncOpenToDb = async (isOpen: boolean) => {
        collection && await updateCollection(collection.id, { isOpen }, true)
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

        if(!collection) return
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


    return {
        handelCreateCollection,
        handleCreateDocument,
        pending,

        open,
        setOpen
    }
}
