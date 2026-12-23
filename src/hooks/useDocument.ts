import { createDocument } from "@/functions/document"
import { deleteDocument } from "@/functions/document/deleteDocument"
import { updateDocument } from "@/functions/document/updateDocument"
import { workspaceState } from "@/store/workspaceState"
import { collectionType } from "@/types/collection"
import { documentType } from "@/types/document"
import { useTransition } from "react"
import { toast } from "sonner"
import { useTabs } from "./useTabs"
import { cloneDocument } from "@/functions/cloneData"

export default function useDocument({
    document,
    collection
}: {
    document?: documentType
    collection?: collectionType
}) {

    const { switchSelection } = useTabs()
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

            const documentRecord = await createDocument(name, collection?.id)
            await reloadActiveWorkspace()
            if (documentRecord) {
                switchSelection(collection.id, documentRecord.id)
            }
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


    const handleClone = () => {
        if (!document) return
        startTransition(async () => {
            const newDocument = await cloneDocument(document.id)
            await reloadActiveWorkspace()
            if (newDocument) {
                switchSelection(newDocument.collectionId, newDocument.id)
            }
        })
    }

    return {
        handleCreateDocument,
        handleDeleteDocument,
        handleRenameDocument,
        handleClone,

        pending,
    }
}
