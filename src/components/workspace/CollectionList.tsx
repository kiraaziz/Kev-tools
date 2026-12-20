// import { useWorkspace } from "@/store/workspaceState"
// import { CheckIcon, ChevronRight, EllipsisVerticalIcon, LibrariesIcon, LoaderCircleIcon, Plus, Search, XIcon } from "@hugeicons/core-free-icons"
// import { HugeiconsIcon } from "@hugeicons/react"
// import { Button } from "../ui/button"
// import { useEffect, useState, useTransition } from "react"
// import { Input } from "../ui/input"
// import { useCreateCollection } from "@/hooks/data/Collection"
// import { cn } from "cn"
// import { toast } from "sonner"

// export default function CollectionList() {

//     const [pending, startTransition] = useTransition()
//     const [collectionName, setCollectionName] = useState("Untitled collection")
//     const [openCreateCollection, setOpenCreateCollection] = useState(false)
//     const { activeWorkspace, reloadActiveWorkspace } = useWorkspace()

//     const createCollection = () => {

//         if (!collectionName) {
//             toast.error("Please enter a name for your workspace")
//             return
//         }

//         startTransition(async () => {

//             if (!activeWorkspace) return
//             const existingNames = activeWorkspace?.collection.map(item => item.name) || []
//             let name = collectionName
//             let count = 1

//             while (existingNames.includes(name)) {
//                 name = `${collectionName} - ${count}`
//                 count++
//             }

//             await useCreateCollection(name, activeWorkspace.id)
//             await reloadActiveWorkspace()
//             setOpenCreateCollection(false)
//         })
//     }

//     useEffect(() => {
//         setCollectionName("Untitled collection")
//     }, [openCreateCollection])

//     return (
//         <div>
//             <div className="border-b px-1.5 py-1 flex items-center justify-between">
//                 <div className="flex items-center justify-center gap-1 text-foreground/80">
//                     <HugeiconsIcon strokeWidth={1.2} icon={LibrariesIcon} size={17} />
//                     <h2 className="text-sm">Collections</h2>
//                 </div>
//                 <div className="flex items-center justify-center gap-0">
//                     <Button size="icon-xs" variant="ghost">
//                         <HugeiconsIcon icon={Search} />
//                     </Button>
//                     <Button onClick={() => setOpenCreateCollection(true)} size="icon-xs" variant="ghost">
//                         <HugeiconsIcon icon={Plus} />
//                     </Button>
//                     <Button size="icon-xs" variant="ghost">
//                         <HugeiconsIcon icon={EllipsisVerticalIcon} />
//                     </Button>
//                 </div>
//             </div>
//             {openCreateCollection && <div className="p-2 flex items-center justify-start gap-1">
//                 <form onSubmit={(e) => {
//                     e.preventDefault()
//                     createCollection()
//                 }} className="flex-1">
//                     <Input
//                         value={collectionName}
//                         onChange={(e) => setCollectionName(e.target.value)}
//                         onBlur={() => setOpenCreateCollection(false)}
//                         placeholder="Collection name"
//                         className="bg-transparent border-none w-full"
//                         autoFocus />
//                 </form>
//                 <Button onClick={() => createCollection()} size="icon-xs" variant="ghost">
//                     {pending ?
//                         <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" />
//                         : <HugeiconsIcon icon={CheckIcon} />}
//                 </Button>
//                 <Button disabled={pending} onClick={() => setOpenCreateCollection(false)} size="icon-xs" variant="ghost">
//                     <HugeiconsIcon icon={XIcon} />
//                 </Button>
//             </div>}
//             {activeWorkspace?.collection.map((collection, index) => (
//                 <div className={cn(index === 0 && "bg-muted", "flex items-center justify-start gap-1text-base p-1 text-foreground/70")}>
//                     <HugeiconsIcon icon={ChevronRight} size={21} />
//                     <p>{collection.name}</p>
//                 </div>
//             ))}
//         </div>
//     )
// }
