import { CheckIcon, ChevronRight, Copy01Icon, Delete01Icon, EllipsisVerticalIcon, FilePlusIcon, InputCursorTextIcon, LoaderCircleIcon, PlusIcon, XIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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

import useCollection from "@/hooks/useCollection"
import { useEffect, useState } from "react"
import { Input } from "../ui/input"
import DocumentRecord from "../Documents/DocumentRecord"
import useDocument from "@/hooks/useDocument"
import { collectionType } from "@/types/collection"
import { workspaceState } from "@/store/workspaceState"
import { useTabs } from "@/hooks/useTags"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import SortableItem from "../global/SortableItem"

export default function CollectionItem({ collection }: { collection: collectionType }) {

    const [newDocumentName, setNewDocumentName] = useState("Untitled")
    const [openCreateDocument, setOpenCreateDocument] = useState(false)
    const [newName, setNewName] = useState(collection.name)
    const [openRename, setOpenRename] = useState(false)
    const [openDelete, setOpenDelete] = useState(false)

    const {
        open,
        setOpen,
        pending,

        handleRenameCollection,
        handleDeleteCollection,
        handleClone
    } = useCollection({ collection })

    const { handleCreateDocument } = useDocument({ collection: collection })

    const {
        selectedCollection,
        selectedDocument
    } = workspaceState()

    const { switchSelection } = useTabs()

    useEffect(() => {
        setNewDocumentName("Untitled")
    }, [openCreateDocument])

    return (
        <div>
            <div className={`${selectedCollection === collection.id && !selectedDocument ? "bg-muted/40 border-border" : "border-transparent"} border-y flex px-2 items-center justify-between gap-1 text-sm p-0.5 text-foreground/70 group hover:bg-muted/40 ease-in-out duration-200`}>
                <button onClick={() => setOpen(!open)}>
                    <HugeiconsIcon icon={ChevronRight} size={17} className={cn(!open ? "rotate-0" : "rotate-90", "transition-all ease-in-out duration-200")} />
                </button>
                <button onClick={() => {
                    setOpen(true)
                    switchSelection(collection.id, null)
                }} className="flex flex-1 items-center justify-start">
                    <p>{collection.name}</p>
                </button>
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
                                setOpen(true)
                                setOpenCreateDocument(true)
                            }}>
                                <HugeiconsIcon icon={FilePlusIcon} />
                                <p className="text-foreground/70">
                                    New document
                                </p>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => {
                                setNewName(collection.name)
                                setOpenRename(true)
                            }}>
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
            <div className={cn("grid transition-[grid-template-rows] duration-200 ease-in-out", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                <div className="overflow-hidden pb-2">
                    {!pending && openCreateDocument &&
                        <div className="flex items-center justify-center mt-2">
                            <form onSubmit={(e) => {
                                e.preventDefault()
                                handleCreateDocument(newDocumentName, () => setOpenCreateDocument(false))
                            }}>
                                <Input
                                    value={newDocumentName}
                                    onChange={(e) => setNewDocumentName(e.target.value)}
                                    autoFocus
                                    disabled={pending}
                                    onBlur={() => setOpenCreateDocument(false)}
                                    className="border-none bg-transparent mr-2"
                                    placeholder="document name" />
                            </form>
                            <Button onMouseDown={(e) => e.preventDefault()} onClick={() => handleCreateDocument(newDocumentName, () => setOpenCreateDocument(false))} size="icon-xs" variant="ghost">
                                <HugeiconsIcon icon={CheckIcon} />
                            </Button>
                            <Button disabled={pending} onClick={() => setOpenCreateDocument(false)} size="icon-xs" variant="ghost">
                                <HugeiconsIcon icon={XIcon} />
                            </Button>
                        </div>
                    }
                    <div className="-space-y-0.5">
                        {(collection.document && collection.document.length > 0) ?
                            <SortableContext items={collection.document.map(d => `document-${d.id}`)} strategy={verticalListSortingStrategy}>
                                {collection.document.map((document) => (
                                    <SortableItem key={document.id} id={document.id} type="document">
                                        <DocumentRecord document={document} />
                                    </SortableItem>
                                ))}
                            </SortableContext>
                            : <div className="px-4 group hover:bg-muted/40 ease-in-out duration-200">
                                <div className="pl-3 border-l py-1">
                                    <button disabled={pending} onClick={() => handleCreateDocument("Untitled")} className="text-xs opacity-70 mt-1 hover:opacity-90 ease-in-out duration-200 text-primary gap-1 w-full flex items-center">
                                        <HugeiconsIcon icon={PlusIcon} size={15} />
                                        New Document
                                    </button>
                                </div>
                            </div>
                        }
                    </div>
                </div>
            </div>

            <AlertDialog open={openRename} onOpenChange={setOpenRename}>
                <AlertDialogContent>
                    <form
                        className="grid gap-4"
                        onSubmit={(e) => {
                            e.preventDefault()
                            handleRenameCollection(newName, () => setOpenRename(false))
                        }}>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Rename collection</AlertDialogTitle>
                        </AlertDialogHeader>
                        <Input
                            disabled={pending}
                            value={newName}
                            onChange={e => setNewName(e.target.value)}
                            autoFocus
                        />
                        <AlertDialogFooter>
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
                            This action cannot be undone. This will permanently delete your collection
                            from your machine.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => {
                            setOpenDelete(false)
                            handleDeleteCollection()
                        }}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}