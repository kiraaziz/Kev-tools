import BottomBar from '@/components/Layout/BottomBar'
import TopBar from '@/components/Layout/TopBar'
import { Toaster } from "@/components/ui/sonner"
import { ReactNode } from 'react'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import Sidebar from './Sidebar'

export default function MainLayout({ children }: { children: ReactNode }) {
    return (
        <div className='h-svh w-svw flex flex-col'>
            <TopBar />
            <div className='flex-1 w-full'>
                <div className='h-full w-full'>
                    <ResizablePanelGroup orientation="horizontal">
                        <ResizablePanel minSize={250} maxSize={500} defaultSize={280} className='overflow-auto'>
                            <Sidebar />
                        </ResizablePanel>
                        <ResizableHandle />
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
