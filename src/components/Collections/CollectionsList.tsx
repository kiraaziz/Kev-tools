import { CheckIcon, EllipsisVerticalIcon, EyeClosedIcon, LibrariesIcon, LoaderCircleIcon, Plus, Search, XIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"
import { Input } from "../ui/input"
import { workspaceState } from "@/store/workspaceState"
import CollectionItem from "./CollectionItem"
import useCollection from "@/hooks/useCollection"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function CollectionList() {

    const {
        handelCreateCollection,
        closeAll,
        pending
    } = useCollection({})

    const {
        activeWorkspace,
        reloadActiveWorkspace,
        searchText,
        setSearchText,
    } = workspaceState()

    const [collectionName, setCollectionName] = useState("Untitled collection")
    const [openCreateCollection, setOpenCreateCollection] = useState(false)
    const [openSearch, setOpenSearch] = useState(false)

    useEffect(() => {
        setCollectionName("Untitled collection")
    }, [openCreateCollection])

    useEffect(() => {
        setSearchText("")
        reloadActiveWorkspace()
    }, [openSearch])

    return (
        <div>
            <div className="border-b px-1.5 py-1 flex items-center justify-between">
                <div className="flex items-center justify-center gap-1 text-foreground/80">
                    <HugeiconsIcon strokeWidth={1.2} icon={LibrariesIcon} size={17} />
                    <h2 className="text-sm">Collections</h2>
                </div>
                <div className="flex items-center justify-center gap-0">
                    <Button onClick={() => setOpenSearch(!openSearch)} size="icon-xs" variant="ghost">
                        <HugeiconsIcon icon={Search} />
                    </Button>
                    <Button onClick={() => setOpenCreateCollection(true)} size="icon-xs" variant="ghost">
                        <HugeiconsIcon icon={Plus} />
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button disabled={pending} size="icon-xs" variant="ghost">
                                {pending ?
                                    <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />
                                    : <HugeiconsIcon icon={EllipsisVerticalIcon} />}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuGroup>
                                <DropdownMenuItem onClick={() => closeAll()}>
                                    <HugeiconsIcon icon={EyeClosedIcon} className="h-3.5! opacity-60" />
                                    <p className="text-foreground/70">
                                        Close all
                                    </p>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setOpenSearch(true)}>
                                    <HugeiconsIcon icon={Search} className="h-3.5! opacity-60" />
                                    <p className="text-foreground/70">
                                        Search
                                    </p>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setOpenCreateCollection(true)} >
                                    <HugeiconsIcon icon={Plus} className="h-3.5! opacity-60" />
                                    <p className="text-foreground/70">
                                        New collection
                                    </p>
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
            {openSearch && <div className="p-2 flex items-center justify-start relative gap-1">
                <HugeiconsIcon icon={Search} size={15} className="absolute left-6" />
                <Input
                    value={searchText}
                    onChange={(e) => {
                        setSearchText(e.target.value)
                        reloadActiveWorkspace()
                    }}
                    placeholder="Collection name"
                    className="pl-10 pr-12 bg-transparent border-none w-full"
                    autoFocus />
                <Button onClick={() => setOpenSearch(false)} className="absolute right-6" variant="ghost" size="icon-xs">
                    <HugeiconsIcon icon={XIcon} size={15} />
                </Button>
            </div>}

            {openCreateCollection && <div className="p-2 flex items-center justify-start gap-1">
                <form onSubmit={(e) => {
                    e.preventDefault()
                    handelCreateCollection(collectionName, () => setOpenCreateCollection(false))
                }} className="flex-1">
                    <Input
                        value={collectionName}
                        onChange={(e) => setCollectionName(e.target.value)}
                        onBlur={() => setOpenCreateCollection(false)}
                        placeholder="Collection name"
                        className="bg-transparent border-none w-full"
                        autoFocus />
                </form>
                <Button onClick={() => handelCreateCollection(collectionName, () => setOpenCreateCollection(false))} size="icon-xs" variant="ghost">
                    {pending ?
                        <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />
                        : <HugeiconsIcon icon={CheckIcon} />}
                </Button>
                <Button disabled={pending} onClick={() => setOpenCreateCollection(false)} size="icon-xs" variant="ghost">
                    <HugeiconsIcon icon={XIcon} />
                </Button>
            </div>}

            <div className="pb-3" />
            {activeWorkspace && activeWorkspace.collection.map((collection) => (
                <CollectionItem collection={collection} />
            ))}

            {activeWorkspace && activeWorkspace.collection.length === 0 && <div className="flex items-center justify-center p-5 flex-col">
                <span className="text-sm text-foreground/70">No collections found.</span>
                <Button onClick={()=>handelCreateCollection("Untitled collection")} size="sm" variant="ghost" className="gap-1 text-primary">
                    <HugeiconsIcon icon={Plus} size={10} />
                    Create new
                </Button>
            </div>}
        </div>
    )
}
