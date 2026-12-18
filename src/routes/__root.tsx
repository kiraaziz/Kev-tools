import MainLayout from "@/components/Layout/MainLayout"
import { createRootRoute, Outlet } from "@tanstack/react-router"


const RootLayout = () => (
    <MainLayout>
        <Outlet />
    </MainLayout>
)

export const Route = createRootRoute({ component: RootLayout })