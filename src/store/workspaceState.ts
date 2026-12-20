import { space } from '@/database/schema'
import { getWorkspaceDetails, listWorkspace } from '@/functions/workspace'
import { create } from 'zustand'

export const workspaceState = create<{
    loadingWorkspace: boolean
    workspace: typeof space.$inferSelect[]
    reloadWorkspace: () => Promise<void>

    selectedWorkspaceId: number | null
    setSelectedWorkspaceId: (workspaceId: number) => void

    activeWorkspace: Awaited<ReturnType<typeof getWorkspaceDetails>> | null
    reloadActiveWorkspace: () => Promise<void>
    setActiveWorkspace: (workspaceId: number) => Promise<void>
}>((set, get) => ({

    loadingWorkspace: false,
    workspace: [],
    reloadWorkspace: async () => {
        set({ loadingWorkspace: true })
        const workspace = await listWorkspace()

        if(!get().selectedWorkspaceId && workspace && workspace.length > 0){
            set({selectedWorkspaceId: workspace[0].id})
        }

        set({
            workspace,
            loadingWorkspace: false
        })
    },

    selectedWorkspaceId: null,
    setSelectedWorkspaceId: (id) => set({ selectedWorkspaceId: id }),

    activeWorkspace: null,
    setActiveWorkspace: async (workspaceId: number) => {
        const workspace = await getWorkspaceDetails(workspaceId)
        if (workspace) {
            set({ activeWorkspace: workspace })
        }
    },
    reloadActiveWorkspace: async () => {

        const currentWorkspace = get().activeWorkspace
        if (!currentWorkspace) return

        const workspace = await getWorkspaceDetails(currentWorkspace.id)
        if (workspace) {
            set({ activeWorkspace: workspace })
        }
    }
}))