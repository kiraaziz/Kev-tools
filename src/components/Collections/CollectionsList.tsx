import { CheckIcon, EllipsisVerticalIcon, LibrariesIcon, LoaderCircleIcon, Plus, Search, XIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"
import { Input } from "../ui/input"
import { workspaceState } from "@/store/workspaceState"
import CollectionItem from "./CollectionItem"
import useCollection from "@/hooks/useCollection"

export default function CollectionList() {

    const { handelCreateCollection, pending } = useCollection({})
    const { activeWorkspace } = workspaceState()
    const [collectionName, setCollectionName] = useState("Untitled collection")
    const [openCreateCollection, setOpenCreateCollection] = useState(false)

    useEffect(() => {
        setCollectionName("Untitled collection")
    }, [openCreateCollection])

    return (
        <div>
            <div className="border-b px-1.5 py-1 flex items-center justify-between">
                <div className="flex items-center justify-center gap-1 text-foreground/80">
                    <HugeiconsIcon strokeWidth={1.2} icon={LibrariesIcon} size={17} />
                    <h2 className="text-sm">Collections</h2>
                </div>
                <div className="flex items-center justify-center gap-0">
                    <Button size="icon-xs" variant="ghost">
                        <HugeiconsIcon icon={Search} />
                    </Button>
                    <Button onClick={() => setOpenCreateCollection(true)} size="icon-xs" variant="ghost">
                        <HugeiconsIcon icon={Plus} />
                    </Button>
                    <Button size="icon-xs" variant="ghost">
                        <HugeiconsIcon icon={EllipsisVerticalIcon} />
                    </Button>
                </div>
            </div>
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
            <div className="pb-1" />
            {activeWorkspace && activeWorkspace.collection.map((collection) => (
                <CollectionItem collection={collection} />
            ))}
        </div>
    )
}
