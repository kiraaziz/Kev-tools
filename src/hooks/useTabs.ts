import { createTab } from "@/functions/tabs/createTab"
import { updateWorkspace } from "@/functions/workspace"
import { workspaceState } from "@/store/workspaceState"

export const useTabs = () => {

    const {
        activeWorkspace,
        setSelectedCollection,
        setSelectedDocument,
        reloadActiveWorkspace,
    } = workspaceState()

    const switchSelection = async (collection: number | null, document: number | null) => {
        setSelectedCollection(collection)
        setSelectedDocument(document)

        if (activeWorkspace) {
            const raw = activeWorkspace.savedState
            const previous = typeof raw === 'string' && raw ? JSON.parse(raw) : raw

            // FIRE AND GO
            updateWorkspace(activeWorkspace.id, {
                savedState: {
                    ...(previous as Record<string, unknown> | null | undefined),
                    collection,
                    document,
                },
            }, true)

            if (collection) {
                const alreadyOpenTabs = activeWorkspace.collection.find((c)=>c.id === collection)?.openTabs.map((tab)=>tab.documentId) || []
                if(!document && alreadyOpenTabs.includes(null)){
                    return
                }
                await createTab(collection, document)
                // await reloadActiveWorkspace()
            }
        }
    }

    return {
        switchSelection,
    }
}