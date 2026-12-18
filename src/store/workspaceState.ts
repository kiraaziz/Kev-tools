import { space } from '@/db/schema'
import { useGetWorkspace, useListWorkspace } from '@/hooks/data/Workspace'
import { create } from 'zustand'

export const useWorkspace = create<{
    workspace: typeof space.$inferSelect[]

    loadingWorkspace: boolean
    reloadWorkspace: () => Promise<void>

    activeWorkspace: Awaited<ReturnType<typeof useGetWorkspace>> | null
    reloadActiveWorkspace: () => Promise<void>
    setActiveWorkspace: (workspaceId: number) => Promise<void>
}>((set, get) => ({
    loadingWorkspace: false,

    activeWorkspace: null,
    reloadActiveWorkspace: async () => {

        const currentWorkspace = get().activeWorkspace
        if (!currentWorkspace) return

        const workspace = await useGetWorkspace(currentWorkspace.id)
        if (workspace) {
            set({ activeWorkspace: workspace })
        }
    },
    setActiveWorkspace: async (workspaceId: number) => {
        const workspace = await useGetWorkspace(workspaceId)
        if (workspace) {
            set({ activeWorkspace: workspace })
        }
    },

    workspace: [],
    reloadWorkspace: async () => {
        set({ loadingWorkspace: true })
        const workspace = await useListWorkspace()

        set({
            workspace,
            loadingWorkspace: false
        })
    }
}))