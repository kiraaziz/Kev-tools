import { updateWorkspace } from "@/functions/workspace"
import { workspaceState } from "@/store/workspaceState"

export const useTabs = () => {

    const {
        activeWorkspace,
        setSelectedCollection,
        setSelectedDocument,
    } = workspaceState()

    const switchSelection = async (collection: number | null, document: number | null) => {
        setSelectedCollection(collection)
        setSelectedDocument(document)

        if (activeWorkspace) {
            const raw = activeWorkspace.savedState
            const previous = typeof raw === 'string' && raw ? JSON.parse(raw) : raw

            await updateWorkspace(activeWorkspace.id, {
                savedState: {
                    ...(previous as Record<string, unknown> | null | undefined),
                    collection,
                    document,
                },
            }, true)
        }
    }

    return {
        switchSelection
    }
}