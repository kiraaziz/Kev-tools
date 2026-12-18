import { space } from '@/db/schema'
import { useListWorkspace } from '@/hooks/data/Workspace'
import { create } from 'zustand'

export const useWorkspace = create<{
    workspace: typeof space.$inferSelect[]
    loadingWorkspace: boolean
    reloadWorkspace: () => Promise<void>
}>((set) => ({
    workspace: [],
    loadingWorkspace: false,
    reloadWorkspace: async () => {
        set({ loadingWorkspace: true })
        const workspace = await useListWorkspace()

        set({
            workspace,
            loadingWorkspace: false
        })
    }
}))