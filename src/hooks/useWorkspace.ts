import { space } from "@/database/schema"
import { cloneWorkspace } from "@/functions/cloneData"
import { createWorkspace, deleteWorkspace, updateWorkspace } from "@/functions/workspace"
import { workspaceState } from "@/store/workspaceState"
import { useTransition } from "react"
import { useEffectOnce } from "react-use"
import { toast } from "sonner"

export default function useWorkspace({
    workspace,
    firstIntial
}: {
    workspace?: typeof space.$inferSelect,
    firstIntial?: boolean
}) {

    const [pending, startTransition] = useTransition()
    const {
        reloadWorkspace,
        workspace: workspaceList,
        setSelectedWorkspaceId,
        reloadActiveWorkspace
    } = workspaceState()

    const handleCreateWorkspace = (newWorkspaceName: string, Next?: () => void) => {
        if (!newWorkspaceName) {
            toast.error("Please enter a name for your workspace")
            return
        }

        startTransition(async () => {

            const existingNames = workspaceList.map(item => item.name)
            let name = newWorkspaceName
            let count = 1

            while (existingNames.includes(name)) {
                name = `${newWorkspaceName} - ${count}`
                count++
            }

            const createdWorkspace = await createWorkspace(name)
            await reloadWorkspace()

            if (createdWorkspace) {
                setSelectedWorkspaceId(createdWorkspace.id)
            }

            Next && Next()
        })
    }

    const handleDeleteWorkspace = () => {
        if (!workspace) return
        startTransition(async () => {
            await deleteWorkspace(workspace.id)
            await reloadWorkspace()
            await reloadActiveWorkspace()
        })
    }

    const handleRenameWorkspace = (newWorkspaceName: string, Next?: () => void) => {
        if (!workspace) return

        if (!newWorkspaceName) {
            toast.error("Please enter a name for your workspace")
            return
        }

        startTransition(async () => {

            await updateWorkspace(workspace.id, { name: newWorkspaceName })
            await reloadWorkspace()
            await reloadActiveWorkspace()
            Next && Next()
        })
    }


    const handleDownload = () => toast.info("Not ready yet")
    const handleClone = () => {
        if (!workspace) return
        startTransition(async () => {
            const newWorkspace = await cloneWorkspace(workspace.id)
            if (newWorkspace) {
                setSelectedWorkspaceId(newWorkspace.id)
            }
            await reloadWorkspace()
        })
    }

    useEffectOnce(() => {
        firstIntial && reloadWorkspace()
    })

    return {
        handleCreateWorkspace,
        handleDeleteWorkspace,
        handleRenameWorkspace,
        handleDownload,
        handleClone,
        pending
    }
}
