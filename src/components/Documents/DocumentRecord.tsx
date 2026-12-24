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
import { documentType } from "@/types/document";
import { workspaceState } from "@/store/workspaceState";
import { cn } from "cn";
import { useTabs } from "@/hooks/useTabs";

export default function DocumentRecord({ document }: { document: documentType }) {

  const [newName, setNewName] = useState(document.name)
  const [openRename, setOpenRename] = useState(false)
  const [openDelete, setOpenDelete] = useState(false)

  const {
    handleDeleteDocument,
    handleRenameDocument,
    handleClone,
    pending
  } = useDocument({ document })

  const { selectedDocument } = workspaceState()
  const { switchSelection } = useTabs()

  return (
    <div
      onClick={() => {
        switchSelection(document.collectionId, document.id)
      }} className={cn(selectedDocument === document.id ? "bg-muted/40 border-border" : "border-transparent", "border-y pl-4 group hover:bg-muted/40 ease-in-out duration-200 w-full cursor-pointer")}>
      <div className="pl-3 border-l">
        <div className="flex px-2 items-center justify-between gap-1 text-sm p-0.5 text-foreground/60">
          <button type="button" className="flex flex-1 items-center justify-start">
            <p className="truncate">
              <span className="text-green-400 pr-2">GET</span>
              {document.name}
            </p>
          </button>
          <div onClick={e => e.stopPropagation()}>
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
                  <DropdownMenuItem onClick={() => {
                    setNewName(document.name)
                    setOpenRename(true)
                  }}>
                    <HugeiconsIcon className="w-3 opacity-60" icon={InputCursorTextIcon} />
                    <p className="text-xs! text-foreground/70">
                      Rename
                    </p>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setOpenDelete(true)}>
                    <HugeiconsIcon className="w-3 opacity-60" icon={Delete01Icon} />
                    <p className="text-xs! text-foreground/70">
                      Delete
                    </p>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleClone()}>
                    <HugeiconsIcon className="w-3 opacity-60" icon={Copy01Icon} />
                    <p className="text-xs! text-foreground/70">
                      Clone
                    </p>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div onClick={e => e.stopPropagation()}>
          <AlertDialog open={openRename} onOpenChange={setOpenRename}>
            <AlertDialogContent>
              <form
                className="grid"
                onSubmit={(e) => {
                  e.preventDefault()
                  handleRenameDocument(newName, () => setOpenRename(false))
                }}>
                <AlertDialogHeader>
                  <AlertDialogTitle>Rename document</AlertDialogTitle>
                </AlertDialogHeader>
                <Input
                  disabled={pending}
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  autoFocus
                />
                <AlertDialogFooter className="mt-4">
                  <AlertDialogCancel type="button" disabled={pending}>Cancel</AlertDialogCancel>
                  <Button type="submit" disabled={pending}>
                    {pending && <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />}
                    Save
                  </Button>
                </AlertDialogFooter>
              </form>
            </AlertDialogContent>
          </AlertDialog>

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
      </div>
    </div>
  )
}