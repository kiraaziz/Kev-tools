import { space } from '@/db/schema'
import { useGetWorkspace, useListWorkspace } from '@/hooks/data/Workspace'
import { create } from 'zustand'

export const useWorkspace = create<{
    workspace: typeof space.$inferSelect[]
    loadingWorkspace: boolean
    reloadWorkspace: () => Promise<void>

    selectedWorkspaceId: number | null
    setSelectedWorkspaceId: (workspaceId: number) => void

    activeWorkspace: Awaited<ReturnType<typeof useGetWorkspace>> | null
    reloadActiveWorkspace: () => Promise<void>
    setActiveWorkspace: (workspaceId: number) => Promise<void>
}>((set, get) => ({

    loadingWorkspace: false,
    workspace: [],
    reloadWorkspace: async () => {
        set({ loadingWorkspace: true })
        const workspace = await useListWorkspace()

        set({
            workspace,
            loadingWorkspace: false
        })
    },

    selectedWorkspaceId: null,
    setSelectedWorkspaceId: (id) => set({ selectedWorkspaceId: id }),

    activeWorkspace: null,
    setActiveWorkspace: async (workspaceId: number) => {
        const workspace = await useGetWorkspace(workspaceId)
        if (workspace) {
            set({ activeWorkspace: workspace })
        }
    },
    reloadActiveWorkspace: async () => {

        const currentWorkspace = get().activeWorkspace
        if (!currentWorkspace) return

        const workspace = await useGetWorkspace(currentWorkspace.id)
        if (workspace) {
            set({ activeWorkspace: workspace })
        }
    }
}))