import { space } from '@/database/schema'
import { getWorkspaceDetails, listWorkspace } from '@/functions/workspace'
import { create } from 'zustand'

export const workspaceState = create<{
    searchText: string
    setSearchText: (text: string) => void

    loadingWorkspace: boolean
    workspace: typeof space.$inferSelect[]
    reloadWorkspace: () => Promise<void>

    selectedWorkspaceId: number | null
    setSelectedWorkspaceId: (workspaceId: number) => void

    activeWorkspace: Awaited<ReturnType<typeof getWorkspaceDetails>> | null
    reloadActiveWorkspace: () => Promise<void>
    setActiveWorkspace: (workspaceId: number) => Promise<void>

    selectedCollection: number | null
    setSelectedCollection: (collectionId: number | null) => void

    selectedDocument: number | null
    setSelectedDocument: (documentId: number | null) => void
}>((set, get) => ({

    loadingWorkspace: false,
    workspace: [],
    reloadWorkspace: async () => {
        set({ loadingWorkspace: true })
        const workspace = await listWorkspace()

        if (!get().selectedWorkspaceId && workspace && workspace.length > 0) {
            set({ selectedWorkspaceId: workspace[0].id })
        }

        set({
            workspace,
            loadingWorkspace: false
        })
    },

    selectedWorkspaceId: null,
    setSelectedWorkspaceId: (id) => set({ selectedWorkspaceId: id }),

    searchText: "",
    setSearchText: (text) => set({ searchText: text }),

    activeWorkspace: null,
    setActiveWorkspace: async (workspaceId: number) => {
        set({ loadingWorkspace: true })

        const workspace = await getWorkspaceDetails(workspaceId, get().searchText)
        if (workspace) {
            set({ activeWorkspace: workspace })
        }
        set({ loadingWorkspace: false })
    },
    reloadActiveWorkspace: async () => {
        set({ loadingWorkspace: true })

        if (!get() || typeof get().selectedWorkspaceId !== "number") return
        const workspace = await getWorkspaceDetails(get().selectedWorkspaceId as number, get().searchText)

        if (workspace) {
            const raw = workspace.savedState
            const previous = typeof raw === 'string' && raw ? JSON.parse(raw) : raw

            set({ activeWorkspace: workspace, selectedCollection: previous.collection, selectedDocument: previous.document })
        } else {
            if (get().workspace && get().workspace.length > 0) {
                set({ selectedWorkspaceId: get().workspace[0].id })
            }
        }
        set({ loadingWorkspace: false })
    },

    selectedCollection: null,
    setSelectedCollection: (id) => set({ selectedCollection: id }),

    selectedDocument: null,
    setSelectedDocument: (id) => set({ selectedDocument: id }),
}))