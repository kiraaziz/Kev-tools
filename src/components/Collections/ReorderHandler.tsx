// SOME S*** WRITEN BY FU***** CLAUDE TO CHANGE LATER
import { closestCenter, CollisionDetection, DndContext, DragEndEvent, DragOverEvent, DragOverlay, PointerSensor, pointerWithin, useSensor, useSensors } from "@dnd-kit/core"
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import SortableItem from "../global/SortableItem"
import { collectionType } from "@/types/collection"
import { reorderCollections } from "@/functions/collection/reorderCollections"
import { reorderDocuments } from "@/functions/document/reorderDocuments"
import { useEffect, useState } from "react"
import { workspaceState } from "@/store/workspaceState"
import CollectionItem from "./CollectionItem"

export default function ReorderHandler() {

    const collision: CollisionDetection = args => {
        const only = (type: string) => args.droppableContainers.filter(c => c.data.current?.type === type)

        if (args.active.data.current?.type === "collection") {
            return closestCenter({ ...args, droppableContainers: only("collection") })
        }

        const documents = pointerWithin({ ...args, droppableContainers: only("document") })
        return documents.length ? documents : pointerWithin({ ...args, droppableContainers: only("collection") })
    }

    const {
        activeWorkspace,
        reloadActiveWorkspace,
    } = workspaceState()

    const [items, setItems] = useState<collectionType[]>([])
    const [dragName, setDragName] = useState("")
    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

    useEffect(() => {
        setItems(activeWorkspace?.collection ?? [])
    }, [activeWorkspace])

    const findByDocument = (id: number) => items.find(c => c.document.some(d => d.id === id))

    const handleDragOver = ({ active, over }: DragOverEvent) => {
        const a = active.data.current
        const o = over?.data.current
        if (!o || a?.type !== "document") return

        const from = findByDocument(a.id)
        const to = o.type === "document" ? findByDocument(o.id) : items.find(c => c.id === o.id)
        if (!from || !to || from.id === to.id) return

        const moved = { ...from.document.find(d => d.id === a.id)!, collectionId: to.id }
        const index = o.type === "document" ? to.document.findIndex(d => d.id === o.id) : 0

        setItems(items.map(c => {
            if (c.id === from.id) return { ...c, document: c.document.filter(d => d.id !== a.id) }
            if (c.id === to.id) return { ...c, document: (c.document as any).toSpliced(index, 0, moved) }
            return c
        }))
    }

    const handleDragEnd = async ({ active, over }: DragEndEvent) => {
        setDragName("")
        const a = active.data.current
        const o = over?.data.current
        if (!a || !o) return setItems(activeWorkspace?.collection ?? [])

        if (a.type === "collection") {
            const next = arrayMove(items, items.findIndex(c => c.id === a.id), items.findIndex(c => c.id === o.id))
            setItems(next)
            await reorderCollections(next.map(c => c.id))
        } else {
            const target = findByDocument(a.id)
            if (!target) return
            const overIndex = target.document.findIndex(d => o.type === "document" && d.id === o.id)
            const documents = overIndex < 0
                ? target.document
                : arrayMove(target.document, target.document.findIndex(d => d.id === a.id), overIndex)
            setItems(items.map(c => c.id === target.id ? { ...c, document: documents } : c))
            await reorderDocuments(target.id, documents.map(d => d.id))
        }

        await reloadActiveWorkspace()
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={collision}
            onDragStart={({ active }) => {
                const { type, id } = active.data.current!
                const item = type === "collection"
                    ? items.find(c => c.id === id)
                    : findByDocument(id)?.document.find(d => d.id === id)
                setDragName(item?.name ?? "")
            }}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
            onDragCancel={() => {
                setDragName("")
                setItems(activeWorkspace?.collection ?? [])
            }}>
            <SortableContext items={items.map(c => `collection-${c.id}`)} strategy={verticalListSortingStrategy}>
                {items.map((collection) => (
                    <SortableItem key={collection.id} id={collection.id} type="collection">
                        <CollectionItem collection={collection} />
                    </SortableItem>
                ))}
            </SortableContext>
            <DragOverlay>
                {dragName && <div className="bg-muted border rounded-md px-3 py-1 text-sm w-fit">{dragName}</div>}
            </DragOverlay>
        </DndContext>
    )
}
