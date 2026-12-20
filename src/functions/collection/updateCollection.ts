
import { db } from "@/database/provider"
import { collection } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const updateCollection = async (id: number, name: string) => {
    try {
        await db.update(collection).set({ name }).where(eq(collection.id, id))
        toast.success("Collection updated")
    } catch (error) {
        toast.error("Failed to update collection")
    }
}
