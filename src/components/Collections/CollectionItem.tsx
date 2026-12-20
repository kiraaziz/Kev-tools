import { getWorkspaceDetails } from "@/functions/workspace"
import { CheckIcon, ChevronRight, EllipsisVerticalIcon, FilePlusIcon, LoaderCircleIcon, PlusIcon, XIcon } from "@hugeicons/core-free-icons"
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

import useCollection from "@/hooks/useCollection"
import { useEffect, useState } from "react"
import { Input } from "../ui/input"

export default function CollectionItem({ collection }: { collection: NonNullable<Awaited<ReturnType<typeof getWorkspaceDetails>>>["collection"][number] }) {

    const [newDocumentName, setNewDocumentName] = useState("Untitled")
    const [openCreateDocument, setOpenCreateDocument] = useState(false)
    const { open, setOpen, handleCreateDocument, pending } = useCollection({ collection })

    useEffect(() => {
        setNewDocumentName("Untitled")
    }, [openCreateDocument])

    return (
        <div>
            <div className="flex items-center justify-between gap-1 text-sm p-0.5 text-foreground/70">
                <button onClick={() => setOpen(!open)}>
                    <HugeiconsIcon icon={ChevronRight} size={17} className={cn(!open ? "rotate-0" : "rotate-90", "transition-all ease-in-out duration-200")} />
                </button>
                <button onClick={()=>{

                    setOpen(true)
                }} className=" flex flex-1 items-center justify-start">
                    <p>{collection.name}</p>
                </button>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Button size="icon-xs" variant="ghost">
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
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div className={cn("grid transition-[grid-template-rows] duration-200 ease-in-out", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} >
                <div className="overflow-hidden px-2 pb-2">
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
                                    placeholder="workspace name" />
                            </form>
                            <Button onClick={() => handleCreateDocument(newDocumentName, () => setOpenCreateDocument(false))} size="icon-xs" variant="ghost">
                                <HugeiconsIcon icon={CheckIcon} />
                            </Button>
                            <Button disabled={pending} onClick={() => setOpenCreateDocument(false)} size="icon-xs" variant="ghost">
                                <HugeiconsIcon icon={XIcon} />
                            </Button>
                        </div>
                    }
                    <div className="pl-3 border-l py-1 space-y-0.5">
                        {(collection.document && collection.document.length > 0) ?
                            <>
                                {collection.document.map((document) => (
                                    <div className="text-sm text-foreground/60">
                                        {document.name} 
                                    </div>
                                ))}
                            </>
                            : <button disabled={pending} onClick={() => handleCreateDocument("Untitled")} className="text-xs opacity-70 mt-1 hover:opacity-90 ease-in-out duration-200 text-primary gap-1 w-full flex items-center ">
                                <HugeiconsIcon icon={PlusIcon} size={15} />
                                New Document
                            </button>}
                    </div>
                </div>
            </div>
        </div>
    )
}
