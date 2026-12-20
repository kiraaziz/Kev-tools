import { createWorkspace } from "@/functions/workspace"
import { workspaceState } from "@/store/workspaceState"
import { useTransition } from "react"
import { useEffectOnce } from "react-use"
import { toast } from "sonner"

export default function useWorkspace({ firstIntial}: { firstIntial?: boolean }) {

    // const navigation = useNavigate()
    const [pending, startTransition] = useTransition()
    const { reloadWorkspace, workspace, setSelectedWorkspaceId } = workspaceState()

    const handleCreateWorkspace = (newWorkspaceName: string, Next?: () => void) => {
        if (!newWorkspaceName) {
            toast.error("Please enter a name for your workspace")
            return
        }

        startTransition(async () => {

            const existingNames = workspace.map(item => item.name)
            let name = newWorkspaceName
            let count = 1

            while (existingNames.includes(name)) {
                name = `${newWorkspaceName} - ${count}`
                count++
            }

            const createdWorkspace = await createWorkspace(name)
            await reloadWorkspace()

            Next && Next()
            if (createdWorkspace) {
                setSelectedWorkspaceId(createdWorkspace.id)
            }
        })
    }

    useEffectOnce(() => {
        firstIntial && reloadWorkspace()
    })

    return {
        handleCreateWorkspace,
        pending
    }
}
