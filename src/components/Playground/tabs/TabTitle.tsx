import { documentType } from "@/types/document";
import { Home04Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function TabTitle({ document }: { document: documentType | null }) {

    return (
        <div className="relative w-full">
            <p className="truncate max-w-36 flex items-center gap-2">
                <div className="absolute h-full w-20 bg-linear-to-l from-background -right-3.5 bottom-0 " />
                {document ? <>
                    <TypeRender tabType={document.type} />
                    {document.name}
                </> : <>
                    <HugeiconsIcon icon={Home04Icon} size={17} className="text-primary/70" />
                    Overview
                </>}
            </p>
        </div>
    )
}

const TypeRender = ({ tabType }: { tabType: string }) => {

    if (tabType === "empty") return <span className="capitalize text-sm text-purple-400">Empty</span>
    return null
}
