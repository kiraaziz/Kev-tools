import { db } from "@/database/provider"
import { space } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const updateWorkspace = async (id: number, name: string) => {
    try {
        await db.update(space).set({ name }).where(eq(space.id, id))
        toast.success("Workspace updated")
    } catch (error) {
        toast.error("Failed to update workspace")
    }
}
