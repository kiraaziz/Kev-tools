import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { workspaceState } from "@/store/workspaceState"

export default function SortableItem({ id, type, children }: { id: number, type: "collection" | "document" | "tab", children: React.ReactNode }) {

    const { searchText } = workspaceState()
    const { setNodeRef, listeners, transform, transition, isDragging } = useSortable({
        id: `${type}-${id}`,
        data: { type, id },
        disabled: !!searchText
    })

    return (
        <div
            ref={setNodeRef}
            style={{ transform: CSS.Translate.toString(transform), transition }}
            className={isDragging ? "opacity-40" : ""}
            onPointerDown={e => {
                const target = e.target as HTMLElement
                if (e.currentTarget.contains(target) && !target.closest("input")) listeners?.onPointerDown(e)
            }}>
            {children}
        </div>
    )
}