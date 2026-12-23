import { createDocument } from "@/functions/document"
import { deleteDocument } from "@/functions/document/deleteDocument"
import { updateDocument } from "@/functions/document/updateDocument"
import { workspaceState } from "@/store/workspaceState"
import { collectionType } from "@/types/collection"
import { documentType } from "@/types/document"
import { useTransition } from "react"
import { toast } from "sonner"

export default function useDocument({
    document,
    collection
}: {
    document?: documentType
    collection?: collectionType
}) {

    const [pending, startTransition] = useTransition()
    const {
        activeWorkspace,
        reloadActiveWorkspace
    } = workspaceState()

    const handleCreateDocument = (documentName: string, Next?: () => void) => {

        if (!collection) return
        if (!documentName) {
            toast.error("Please enter a name for your document")
            return
        }

        startTransition(async () => {

            if (!activeWorkspace) return
            const existingNames = collection.document.map(item => item.name) || []
            let name = documentName
            let count = 1

            while (existingNames.includes(name)) {
                name = `${documentName} - ${count}`
                count++
            }

            await createDocument(name, collection?.id)
            await reloadActiveWorkspace()
            Next && Next()
        })
    }

    const handleRenameDocument = (newDocumentName: string, Next?: () => void) => {
        if (!document || !activeWorkspace) return

        if (!newDocumentName) {
            toast.error("Please enter a name for your document")
            return
        }

        startTransition(async () => {

            await updateDocument(document.id, { name: newDocumentName })
            await reloadActiveWorkspace()
            Next && Next()
        })
    }

    const handleDeleteDocument = () => {
        if (!document) return
        startTransition(async () => {
            await deleteDocument(document.id)
            await reloadActiveWorkspace()
        })
    }


    const handleClone = () => toast.info("Not ready yet")

    return {
        handleCreateDocument,
        handleDeleteDocument,
        handleRenameDocument,
        handleClone,

        pending,
    }
}
