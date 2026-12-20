import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "../ui/button";
import { Github, Search, Settings01Icon } from "@hugeicons/core-free-icons";

export default function BottomBar() {
    return (
        <div className="w-full border-t flex items-center justify-between p-1">
            <div className="flex items-center justify-center gap-1">
                <Button size="icon-xs" className="text-foreground/70" variant="ghost">
                    <HugeiconsIcon icon={Settings01Icon} />
                </Button>
                <Button size="icon-xs" className="text-foreground/70" variant="ghost">
                    <HugeiconsIcon icon={Github} />
                </Button>
            </div>
            <div className="">

            </div>
            <div className="flex items-center justify-center gap-1">
                <Button size="xs" className="text-foreground/70" variant="ghost">
                    <HugeiconsIcon icon={Search} />
                    Search
                </Button>
                <Button size="xs" className="text-foreground/70" variant="ghost">
                    {import.meta.env.VITE_VERSION}
                </Button>
            </div>
        </div>
    )
}
