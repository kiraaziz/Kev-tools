import BottomBar from '@/components/Layout/BottomBar'
import TopBar from '@/components/Layout/TopBar'
import { Toaster } from "@/components/ui/sonner"
import { ReactNode, useEffect } from 'react'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import Sidebar from './Sidebar'
import { configsState } from '@/store/configsState'
import { cn } from 'cn'
import { usePanelRef } from 'react-resizable-panels'

export default function MainLayout({ children }: { children: ReactNode }) {

    const { openSideBar } = configsState()
    const sidebarRef = usePanelRef()

    useEffect(() => {
        openSideBar ? sidebarRef.current?.expand() : sidebarRef.current?.collapse()
    }, [openSideBar])


    return (
        <div className='h-svh w-svw flex flex-col'>
            <TopBar />
            <div className='flex-1 w-full overflow-hidden'>
                <div className='h-full w-full'>
                    <ResizablePanelGroup orientation="horizontal">
                        <ResizablePanel
                            panelRef={sidebarRef}
                            collapsible
                            collapsedSize={0}
                            minSize={250}
                            maxSize={500}
                            defaultSize={280}
                            className={cn('overflow-hidden ease-in-out')} >
                            <Sidebar />
                        </ResizablePanel>
                        {openSideBar && <ResizableHandle />}
                        <ResizablePanel>
                            {children}
                        </ResizablePanel>
                    </ResizablePanelGroup>
                </div>
            </div>
            <BottomBar />
            <Toaster />
        </div>
    )
}
