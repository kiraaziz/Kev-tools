import BottomBar from '@/components/global/BottomBar'
import TopBar from '@/components/global/TopBar'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable"
// import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const RootLayout = () => (
    <div className='h-svh w-svw flex flex-col'>
        <TopBar />
        <div className='flex-1 w-full'>
            <ResizablePanelGroup orientation="horizontal">
                <ResizablePanel minSize={250} maxSize={500} defaultSize={300}>
                    
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel>
                    <Outlet />
                </ResizablePanel>
            </ResizablePanelGroup>
        </div>
        <BottomBar />
    </div>
)

export const Route = createRootRoute({ component: RootLayout })