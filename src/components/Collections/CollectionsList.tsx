import { EllipsisVerticalIcon, EyeClosedIcon, LibrariesIcon, LoaderCircleIcon, Plus, Search, XIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"
import { Input } from "../ui/input"
import { workspaceState } from "@/store/workspaceState"
import useCollection from "@/hooks/useCollection"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import ReorderHandler from "./ReorderHandler"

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
            <div className="border-b border-border/50 px-2 py-1.5 flex items-center justify-between">
                <div className="flex items-center justify-center gap-1 text-foreground/80">
                    <HugeiconsIcon icon={LibrariesIcon} size={19} className="opacity-70" />
                    <h2 className="text-sm">Collections</h2>
                </div>
                <div className="flex items-center justify-center gap-0">
                    <Button onClick={() => setOpenSearch(!openSearch)} className="opacity-70" size="icon-xs" variant="ghost">
                        <HugeiconsIcon icon={Search}  />
                    </Button>
                    <Button onClick={() => setOpenCreateCollection(true)} size="icon-xs" variant="ghost">
                        <HugeiconsIcon icon={Plus} className="opacity-70"/>
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <Button disabled={pending} size="icon-xs" variant="ghost" className="opacity-70">
                                {pending ?
                                    <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />
                                    : <HugeiconsIcon icon={EllipsisVerticalIcon} />}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="min-w-36">
                            <DropdownMenuGroup>
                                <DropdownMenuItem onClick={() => closeAll()}>
                                    <HugeiconsIcon icon={EyeClosedIcon} className="h-3! opacity-60" />
                                    <p className="text-foreground/70 text-xs!">
                                        Close all
                                    </p>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setOpenSearch(true)}>
                                    <HugeiconsIcon icon={Search} className="h-3! opacity-60" />
                                    <p className="text-foreground/70 text-xs">
                                        Search
                                    </p>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setOpenCreateCollection(true)}>
                                    <HugeiconsIcon icon={Plus} className="h-3! opacity-60" />
                                    <p className="text-foreground/70 text-xs">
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

            <div className="pb-3" />
            <ReorderHandler />
            {activeWorkspace && activeWorkspace.collection.length === 0 && <div className="flex items-center justify-center p-5 flex-col">
                <span className="text-sm text-foreground/70">No collections found.</span>
                <Button onClick={() => handelCreateCollection("Untitled collection")} size="sm" variant="ghost" className="gap-1 text-primary">
                    <HugeiconsIcon icon={Plus} size={10} />
                    Create new
                </Button>
            </div>}

            <AlertDialog open={openCreateCollection} onOpenChange={setOpenCreateCollection}>
                <AlertDialogContent>
                    <form
                        className="grid"
                        onSubmit={(e) => {
                            e.preventDefault()
                            handelCreateCollection(collectionName, () => setOpenCreateCollection(false))
                        }}>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Create collection</AlertDialogTitle>
                        </AlertDialogHeader>
                        <Input
                            value={collectionName}
                            onChange={(e) => setCollectionName(e.target.value)}
                            disabled={pending}
                            placeholder="Collection name"
                            autoFocus
                        />
                        <AlertDialogFooter className="mt-4">
                            <AlertDialogCancel type="button" disabled={pending}>Cancel</AlertDialogCancel>
                            <Button type="submit" disabled={pending}>
                                {pending && <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />}
                                Create
                            </Button>
                        </AlertDialogFooter>
                    </form>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}