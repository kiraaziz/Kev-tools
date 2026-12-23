import Logo from "../global/Logo"
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, Copy01Icon, Minus, PanelLeftIcon, PanelLeftOpenIcon, Square } from '@hugeicons/core-free-icons'
import { getCurrentWindow } from '@tauri-apps/api/window'
import { useEffect, useState } from "react"
import { Button } from "../ui/button"
import WorkspaceDropdown from "../Workspace/WorkspaceDropdown"
import { configsState } from "@/store/configsState"

export default function TopBar() {

    const { openSideBar, setOpenSideBar } = configsState()

    const appWindow = getCurrentWindow()
    const [isMaximized, setIsMaximized] = useState(false)

    useEffect(() => {
        const update = () => appWindow.isMaximized().then(setIsMaximized)
        update()
        const unlisten = appWindow.onResized(update)
        return () => { unlisten.then(off => off()) }
    }, [])

    return (
        <div className="titlebar w-full grid select-none border-b border-border/50">
            <div className="flex items-center justify-between">
                <div className="px-1 flex items-center justify-center">
                    <Button onClick={() => setOpenSideBar(!openSideBar)} size="icon" variant="ghost">
                        <HugeiconsIcon icon={!openSideBar ? PanelLeftIcon : PanelLeftOpenIcon} size={16} className="text-foreground/60" />
                    </Button>
                    <WorkspaceDropdown />
                </div>
                <div data-tauri-drag-region className="flex-1 flex items-center justify-center h-full">
                    <Logo />
                </div>
                <div className="flex items-center justify-center">
                    <button id="titlebar-minimize" title="minimize" onClick={() => appWindow.minimize()} className="h-10 w-10 flex items-center justify-center hover:bg-muted ease-in-out duration-200">
                        <HugeiconsIcon icon={Minus} size={16} className="text-foreground/60" />
                    </button>
                    <button id="titlebar-maximize" title={isMaximized ? "restore" : "maximize"} onClick={() => appWindow.toggleMaximize()} className="h-10 w-10 flex items-center justify-center hover:bg-muted ease-in-out duration-200">
                        <HugeiconsIcon icon={isMaximized ? Copy01Icon : Square} size={isMaximized ? 16 : 14} className="text-foreground/60" />
                    </button>
                    <button id="titlebar-close" title="close" onClick={() => appWindow.close()} className="h-10 w-10 flex items-center justify-center hover:bg-destructive/20 ease-in-out duration-200">
                        <HugeiconsIcon icon={Cancel01Icon} size={16} className="text-foreground/60" />
                    </button>
                </div>
            </div>
        </div>
    )
}
