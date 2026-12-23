import { getWorkspaceDetails } from "@/functions/workspace";
import useDocument from "@/hooks/useDocument";
import { useState } from "react";
import { Copy01Icon, Delete01Icon, EllipsisVerticalIcon, InputCursorTextIcon, LoaderCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "../ui/input";

export default function DocumentRecord({ document }: { document: NonNullable<Awaited<ReturnType<typeof getWorkspaceDetails>>>["collection"][number]["document"][number] }) {

  const [newName, setNewName] = useState(document.name)
  const [openRename, setOpenRename] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)

  const {
    handleDeleteDocument,
    handleRenameDocument,
    handleClone,
    pending
  } = useDocument({ document })

  return (
    <div>
      <div className="flex px-2 items-center justify-between gap-1 text-sm p-0.5 text-foreground/60">
        {openRename ?
          <form
            className="flex flex-1 items-center justify-start"
            onSubmit={(e) => {
              e.preventDefault()
              handleRenameDocument(newName, () => setOpenRename(false))
            }}>
            <Input
              disabled={pending}
              value={newName}
              onChange={e => setNewName(e.target.value)}
              autoFocus
              className="border-none bg-transparent"
            />
          </form>
          : <button className="flex flex-1 items-center justify-start">
            <p>{document.name}</p>
          </button>}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button disabled={pending} size="icon-xs" variant="ghost" className="opacity-0 group-hover:opacity-100">
              {pending ?
                <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />
                : <HugeiconsIcon icon={EllipsisVerticalIcon} />}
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
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={openDelete} onOpenChange={(e) => setOpenDelete(e)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your document
              from your machine.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              setOpenDelete(false)
              handleDeleteDocument()
            }}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}