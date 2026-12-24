import { useTabs } from "@/hooks/useTabs"
import { workspaceState } from "@/store/workspaceState"
import { LibrariesIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "cn"

export default function OpenTabs() {

    const {
        selectedCollection,
        selectedDocument,
        activeWorkspace
    } = workspaceState()
    const { switchSelection } = useTabs()

    const activeCollection = activeWorkspace?.collection.find((c) => c.id === selectedCollection)
    if (!activeCollection) return null

    return (
        <div className="py-5">
            <div className="px-5 flex items-center justify-start gap-2">
                <HugeiconsIcon icon={LibrariesIcon} size={25} className="opacity-50" />
                <h1 className="opacity-80">{activeCollection.name}</h1>
            </div>
            <div className="w-full translate-y-0.5 overflow-y-visible mt-5 border-b px-5">
                <div className="flex gap-2.5">
                    {activeCollection.openTabs.map((d) => (
                        <button onClick={() => switchSelection(d.collectionId, d.documentId)} className={cn(selectedDocument === d.documentId && "border-t border-x", "relative py-2 px-4 rounded-t-4xl")}>
                            {selectedDocument === d.documentId && <div className="w-full bg-background z-10 translate-y-1 h-2 absolute left-0 bottom-0" />}
                            {selectedDocument === d.documentId && <div className="w-4  h-4 bg-background z-10 absolute -left-2 -bottom-2">
                                <div className="h-full w-full relative overflow-hidden">
                                    <div className="h-10 w-10  border-b border-r rounded-4xl -translate-y-8 -translate-x-8" />
                                </div>
                            </div>}
                            {selectedDocument === d.documentId && <div className="w-4  h-4 bg-background z-10 absolute -right-2 -bottom-2">
                                <div className="h-full w-full relative overflow-hidden">
                                    <div className="h-10 w-10  border-b border-l rounded-4xl  -translate-y-8 translate-x-2" />
                                </div>
                            </div>}
                            <p className="truncate">
                                {/* <span className="text-purple-400 pr-2">PATCH</span> */}
                                {d.document?.name || "root"}
                            </p>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
