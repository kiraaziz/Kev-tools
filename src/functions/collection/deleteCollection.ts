
import { db } from "@/database/provider"
import { collection } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const deleteCollection = async (id: number) => {
    try {
        await db
            .delete(collection)
            .where(eq(collection.id, id))
        toast.success("Collection deleted")
    } catch (error) {
        toast.error("Failed to delete collection")
    }
}
