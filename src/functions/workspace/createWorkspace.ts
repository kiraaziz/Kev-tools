import { db } from "@/database/provider"
import { space } from "@/database/schema"
import { toast } from "sonner"

export const createWorkspace = async (name: string) => {
    try {
        const [workspace] = await db
            .insert(space)
            .values({ name }).returning()
        toast.success("Workspace created")
        
        return workspace
    } catch (error) {
        toast.error("Failed to create workspace")
    }
}