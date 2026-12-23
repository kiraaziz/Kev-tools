import { db } from "@/database/provider"
import { space } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const deleteWorkspace = async (id: number) => {
    try {
        await db
            .delete(space)
            .where(eq(space.id, id))
        toast.success("Workspace deleted")
    } catch (error) {
        toast.error("Failed to delete workspace")
    }
}