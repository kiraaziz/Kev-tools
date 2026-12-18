import BottomBar from '@/components/Layout/BottomBar'
import TopBar from '@/components/Layout/TopBar'
import { Toaster } from "@/components/ui/sonner"
import { ReactNode } from 'react'

export default function MainLayout({ children }: { children: ReactNode }) {
    return (
        <div className='h-svh w-svw flex flex-col'>
            <TopBar />
            <div className='flex-1 w-full'>
                {children}
            </div>
            <BottomBar />
            <Toaster />
        </div>
    )
}
