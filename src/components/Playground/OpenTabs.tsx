import { useEffect, useRef, useState } from "react"
import { closestCenter, DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core"
import { arrayMove, horizontalListSortingStrategy, SortableContext } from "@dnd-kit/sortable"
import SortableItem from "@/components/global/SortableItem"
import { useTabs } from "@/hooks/useTabs"
import { workspaceState } from "@/store/workspaceState"
import { ArrowLeft01Icon, ArrowRight01Icon, LibrariesIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "cn"
import { reorderTabs } from "@/functions/tabs/reorderTabs"
import TabTitle from "./tabs/TabTitle"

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
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)
    const listRef = useRef<HTMLDivElement>(null)
    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

    const syncScroll = () => {
        const el = listRef.current
        if (!el) return
        setCanScrollLeft(el.scrollLeft > 1)
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    }

    useEffect(() => {
        setTabs(activeCollection?.openTabs ?? [])
    }, [activeCollection?.openTabs])

    useEffect(() => {
        syncScroll()
        const el = listRef.current
        if (!el) return
        const observer = new ResizeObserver(syncScroll)
        observer.observe(el)
        return () => observer.disconnect()
    }, [tabs, activeCollection?.id])

    if (!activeCollection) return null

    const scrollBy = (delta: number) => {
        listRef.current?.scrollBy({ left: delta, behavior: "smooth" })
    }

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
            <div className="relative w-full translate-y-0.5 overflow-y-visible mt-5 flex items-center gap-1">
                <button
                    type="button"
                    onClick={() => scrollBy(-240)}
                    className={cn(!canScrollLeft && "opacity-0", "shrink-0 p-1.5 rounded-md hover:bg-muted mr-2")}
                >
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
                </button>
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={tabs.map(t => `tab-${t.id}`)} strategy={horizontalListSortingStrategy}>
                        <div
                            ref={listRef}
                            onScroll={syncScroll}
                            className="flex gap-2.5 overflow-hidden scroll-smooth flex-1"
                        >
                            {tabs.map((tab) => (
                                <SortableItem key={tab.id} id={tab.id} type="tab">
                                    <button
                                        onClick={() => switchSelection(tab.collectionId, tab.documentId)}
                                        className={cn(selectedDocument === tab.documentId && "border-t border-x", "relative py-3 px-4 rounded-t-[0.8rem] whitespace-nowrap")}
                                    >
                                        {selectedDocument === tab.documentId && <div className="w-full bg-background z-10 translate-y-1 h-2 absolute left-0 bottom-0" />}
                                        {selectedDocument === tab.documentId && (
                                            <div className="w-4 h-4 bg-background z-10 absolute -left-2 -bottom-2">
                                                <div className="h-full w-full relative overflow-hidden">
                                                    <div className="h-10 w-10 border-b border-r rounded-[0.8rem] -translate-y-8 -translate-x-8" />
                                                </div>
                                            </div>
                                        )}
                                        {selectedDocument === tab.documentId && (
                                            <div className="w-4 h-4 bg-background z-10 absolute -right-2 -bottom-2">
                                                <div className="h-full w-full relative overflow-hidden">
                                                    <div className="h-10 w-10 border-b border-l rounded-[0.8rem] -translate-y-8 translate-x-2" />
                                                </div>
                                            </div>
                                        )}
                                        <TabTitle document={tab.document} />
                                    </button>
                                </SortableItem>
                            ))}
                        </div>
                    </SortableContext>
                </DndContext>
                <button
                    type="button"
                    onClick={() => scrollBy(240)}
                    className={cn(!canScrollRight && "opacity-0", "shrink-0 p-1.5 rounded-md hover:bg-muted ml-2")}
                >
                    <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                </button>
            </div>
            <div className="border-b" />
        </div>
    )
}