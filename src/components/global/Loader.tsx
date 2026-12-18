import { cn } from "cn"

export default function Loader({className}: {className?: string}) {
    return (
        <div className={cn("loader", className && ` ${className}`)}></div>
    )
}
