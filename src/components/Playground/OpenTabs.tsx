import { useEffect, useState } from "react"
import { closestCenter, DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core"
import { arrayMove, horizontalListSortingStrategy, SortableContext } from "@dnd-kit/sortable"
import SortableItem from "@/components/global/SortableItem"
import { useTabs } from "@/hooks/useTabs"
import { workspaceState } from "@/store/workspaceState"
import { LibrariesIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "cn"
import { reorderTabs } from "@/functions/tabs/reorderTabs"

type TabItem = NonNullable<ReturnType<typeof workspaceState.getState>["activeWorkspace"]>["collection"][number]["openTabs"][number]

export default function OpenTabs() {
    const {
        selectedCollection,
        selectedDocument,
        activeWorkspace,
    } = workspaceState()
    const { switchSelection } = useTabs()

    const activeCollection = activeWorkspace?.collection.find((c) => c.id === selectedCollection)
    const [tabs, setTabs] = useState<TabItem[]>([])
    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

    useEffect(() => {
        setTabs(activeCollection?.openTabs ?? [])
    }, [activeCollection?.openTabs])

    if (!activeCollection) return null

    const handleDragEnd = async ({ active, over }: DragEndEvent) => {
        if (!over || active.id === over.id) return

        const oldIndex = tabs.findIndex(t => `tab-${t.id}` === active.id)
        const newIndex = tabs.findIndex(t => `tab-${t.id}` === over.id)
        const next = arrayMove(tabs, oldIndex, newIndex)

        setTabs(next)
        await reorderTabs(next.map(t => t.id))
    }

    return (
        <div className="py-5">
            <div className="px-5 flex items-center justify-start gap-2">
                <HugeiconsIcon icon={LibrariesIcon} size={25} className="opacity-50" />
                <h1 className="opacity-80">{activeCollection.name}</h1>
            </div>
            <div className="w-full translate-y-0.5 overflow-y-visible mt-5 border-b px-5">
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={tabs.map(t => `tab-${t.id}`)} strategy={horizontalListSortingStrategy}>
                        <div className="flex gap-2.5">
                            {tabs.map((d) => (
                                <SortableItem key={d.id} id={d.id} type="tab" className="flex">
                                    <button
                                        onClick={() => switchSelection(d.collectionId, d.documentId)}
                                        className={cn(selectedDocument === d.documentId && "border-t border-x", "relative py-2 px-4 rounded-t-4xl")}
                                    >
                                        {selectedDocument === d.documentId && <div className="w-full bg-background z-10 translate-y-1 h-2 absolute left-0 bottom-0" />}
                                        {selectedDocument === d.documentId && (
                                            <div className="w-4 h-4 bg-background z-10 absolute -left-2 -bottom-2">
                                                <div className="h-full w-full relative overflow-hidden">
                                                    <div className="h-10 w-10 border-b border-r rounded-4xl -translate-y-8 -translate-x-8" />
                                                </div>
                                            </div>
                                        )}
                                        {selectedDocument === d.documentId && (
                                            <div className="w-4 h-4 bg-background z-10 absolute -right-2 -bottom-2">
                                                <div className="h-full w-full relative overflow-hidden">
                                                    <div className="h-10 w-10 border-b border-l rounded-4xl -translate-y-8 translate-x-2" />
                                                </div>
                                            </div>
                                        )}
                                        <p className="truncate">
                                            {d.document?.name || "root"}
                                        </p>
                                    </button>
                                </SortableItem>
                            ))}
                        </div>
                    </SortableContext>
                </DndContext>
            </div>
        </div>
    )
}