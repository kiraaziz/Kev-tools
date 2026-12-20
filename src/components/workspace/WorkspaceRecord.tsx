import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "../ui/button";
import { Copy01Icon, DashboardSquare01Icon, Delete01Icon, Download01Icon, EllipsisVerticalIcon, InputCursorTextIcon } from "@hugeicons/core-free-icons";
import { space } from "@/database/schema";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import useWorkspace from "@/hooks/useWorkspace";
import { useState } from "react";
import { Input } from "../ui/input";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function WorkspaceRecord({ w }: { w: typeof space.$inferSelect }) {

    const [newName, setNewName] = useState(w.name)
    const [openRename, setOpenRename] = useState(false)
    const [openDelete, setOpenDelete] = useState(false)
    const {
        pending,
        handleRenameWorkspace,
        handleDeleteWorkspace,
        handleDownload,
        handleClone
    } = useWorkspace({ workspace: w })

    return (<>
        <div className='pl-7 p-2 border-b flex items-center justify-between'>
            <div className='flex items-center justify-center gap-2'>
                <HugeiconsIcon icon={DashboardSquare01Icon} size={17} />
                {openRename ?
                    <form onSubmit={(e) => {
                        e.preventDefault()
                        handleRenameWorkspace(newName, () => setOpenRename(false))
                    }}>
                        <Input
                            disabled={pending}
                            value={newName}
                            onChange={e => setNewName(e.target.value)}
                            autoFocus
                            className="border-none bg-transparent"
                        />
                    </form>
                    : <h1 className='text-foreground/70 text-sm'>{w.name}</h1>}
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger>

                    <Button size="icon" variant="ghost">
                        <HugeiconsIcon icon={EllipsisVerticalIcon} />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuGroup>
                        <DropdownMenuItem onClick={() => setOpenRename(true)}>
                            <HugeiconsIcon icon={InputCursorTextIcon} />
                            <p className="text-foreground/70">
                                Rename
                            </p>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setOpenDelete(true)}>
                            <HugeiconsIcon icon={Delete01Icon} />
                            <p className="text-foreground/70">
                                Delete
                            </p>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleClone()}>
                            <HugeiconsIcon icon={Copy01Icon} />
                            <p className="text-foreground/70">
                                Clone
                            </p>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDownload()}>
                            <HugeiconsIcon icon={Download01Icon} />
                            <p className="text-foreground/70">
                                Download
                            </p>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

        </div>
        <AlertDialog open={openDelete} onOpenChange={(e) => setOpenDelete(e)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your workspace
                        from your machine.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => {
                        setOpenDelete(false)
                        handleDeleteWorkspace()
                    }}>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </>
    )
}
