import { useEffect, useState } from "react"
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
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckIcon, ChevronDown, LoaderCircleIcon, Plus, Settings01Icon, XIcon } from "@hugeicons/core-free-icons"
import Loader from "../global/Loader"
import { useNavigate } from "@tanstack/react-router"
import useWorkspace from "@/hooks/useWorkspace"
import { workspaceState } from "@/store/workspaceState"
import { cn } from "cn"

export default function WorkspaceDropdown() {

    const {
        workspace,
        loadingWorkspace,
        activeWorkspace,
        selectedWorkspaceId,
        setSelectedWorkspaceId
    } = workspaceState()

    const {
        handleCreateWorkspace,
        pending
    } = useWorkspace({ firstIntial: true })

    const [openCreate, setOpenCreate] = useState(false)
    const [newWorkspaceName, setNewWorkspaceName] = useState("Untitled workspace")

    const navigation = useNavigate()

    useEffect(() => {
        setNewWorkspaceName("Untitled workspace")
    }, [openCreate])

    if (openCreate) {
        return (
            <div className="flex items-center justify-center">
                <form onSubmit={(e) => {
                    e.preventDefault()
                    handleCreateWorkspace(newWorkspaceName, () => setOpenCreate(false))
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
                <Button onClick={() => handleCreateWorkspace(newWorkspaceName, () => setOpenCreate(false))} size="icon-xs" variant="ghost">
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
                <Button size="default" variant="ghost" className="text-foreground/60">
                    {activeWorkspace ? activeWorkspace.name : "Workspace"}
                    <HugeiconsIcon icon={ChevronDown} size={16} className="text-foreground/60" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="mt-2">
                <DropdownMenuGroup>
                    {loadingWorkspace ? <div className="w-full h-20 flex items-center justify-center">
                        <Loader />
                    </div>
                        : <>
                            {workspace.map((w) => (
                                <DropdownMenuItem
                                    className={cn(selectedWorkspaceId === w.id && "bg-primary/5 text-primary", "truncate")}
                                    onClick={() => setSelectedWorkspaceId(w.id)}>
                                    {w.name}
                                    <HugeiconsIcon className={cn(selectedWorkspaceId !== w.id && "opacity-0", "ml-auto")} icon={CheckIcon} />
                                </DropdownMenuItem>
                            ))}
                        </>}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => setOpenCreate(true)}>
                        <HugeiconsIcon icon={Plus} size={20} className="text-foreground/70" />
                        Create Workspace
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigation({ to: "/workspaces" })}>
                        <HugeiconsIcon icon={Settings01Icon} size={20} className="text-foreground/70" />
                        Workspace List
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}