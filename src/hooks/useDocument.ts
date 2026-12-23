import { deleteDocument } from "@/functions/document/deleteDocument"
import { updateDocument } from "@/functions/document/updateDocument"
import { getWorkspaceDetails } from "@/functions/workspace"
import { workspaceState } from "@/store/workspaceState"
import { useTransition } from "react"
import { toast } from "sonner"

export default function useDocument({ document }: { document: NonNullable<Awaited<ReturnType<typeof getWorkspaceDetails>>>["collection"][number]["document"][number] }) {

    const [pending, startTransition] = useTransition()
    const { activeWorkspace, reloadActiveWorkspace } = workspaceState()

    const handleDeleteDocument = () => {
        if (!document) return
        startTransition(async () => {
            await deleteDocument(document.id)
            await reloadActiveWorkspace()
        })
    }

    const handleRenameDocument = (newDocumentName: string, Next?: () => void) => {
        if (!document || !activeWorkspace) return

        if (!newDocumentName) {
            toast.error("Please enter a name for your document")
            return
        }

        startTransition(async () => {

            const existingNames = activeWorkspace.collection.find((c) => c.id !== document.collectionId)?.document.filter((d) => d.id !== document.id).map((d) => d.name)
            let name = newDocumentName
            let count = 1

            while ((existingNames || []).includes(name)) {
                name = `${newDocumentName} - ${count}`
                count++
            }

            await updateDocument(document.id, { name })
            await reloadActiveWorkspace()
            Next && Next()
        })
    }


    const handleClone = () => toast.info("Not ready yet")

    return {
        handleDeleteDocument,
        handleRenameDocument,
        handleClone,

        pending,

    }
}
