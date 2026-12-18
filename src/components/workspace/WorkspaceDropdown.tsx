import { ReactNode, useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { useCreateWorkspace } from "@/hooks/data/Workspace"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckIcon, LoaderCircleIcon, Plus, Settings01Icon, XIcon } from "@hugeicons/core-free-icons"
import { useWorkspace } from "@/store/workspaceState"
import Loader from "../global/Loader"
import { useEffectOnce } from 'react-use'

export default function WorkspaceDropdown({ children }: { children: ReactNode }) {

    const [pending, startTransition] = useTransition()
    const { reloadWorkspace, workspace, loadingWorkspace } = useWorkspace()
    const [openCreate, setOpenCreate] = useState(false)
    const [newWorkspaceName, setNewWorkspaceName] = useState("Untitled workspace")

    const createWorkspace = () => {
        startTransition(async () => {

            const existingNames = workspace.map(item => item.name)
            let name = newWorkspaceName
            let count = 1

            while (existingNames.includes(name)) {
                name = `${newWorkspaceName} ${count}`
                count++
            }

            await useCreateWorkspace(name)
            await reloadWorkspace()
            setNewWorkspaceName("Untitled workspace")
            setOpenCreate(false)
        })
    }

    useEffectOnce(() => {
        startTransition(async () => {
            await reloadWorkspace()
        })
    })

    if (openCreate) {
        return (
            <div className="flex items-center justify-center">
                <form onSubmit={(e) => {
                    e.preventDefault()
                    createWorkspace()
                }}>
                    <Input
                        value={newWorkspaceName}
                        onChange={(e) => setNewWorkspaceName(e.target.value)}
                        autoFocus
                        disabled={pending}
                        onBlur={() => setOpenCreate(false)}
                        className="border-none bg-transparent mr-2"
                        placeholder="workspace name" />
                </form>
                <Button onClick={() => createWorkspace()} size="icon-xs" variant="ghost">
                    {pending ?
                        <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />
                        : <HugeiconsIcon icon={CheckIcon} />}
                </Button>
                <Button disabled={pending} onClick={() => setOpenCreate(false)} size="icon-xs" variant="ghost">
                    <HugeiconsIcon icon={XIcon} />
                </Button>
            </div>
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="w-50 flex items-center justify-start">
                {children}
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mt-2">
                <DropdownMenuGroup>
                    {loadingWorkspace ? <div className="w-full h-20 flex items-center justify-center">
                        <Loader />
                    </div>
                        : <>
                            {workspace.map((w) => (
                                <DropdownMenuItem>
                                    {w.name}
                                </DropdownMenuItem>
                            ))}
                        </>}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => setOpenCreate(true)}>
                        <HugeiconsIcon icon={Plus} size={20} className="text-primary" />
                        Create Workspace
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <HugeiconsIcon icon={Settings01Icon} size={20} className="text-primary" />
                        Workspace List
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}