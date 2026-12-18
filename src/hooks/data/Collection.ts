
import { db } from "@/db/provider"
import { collection } from "@/db/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const useCreateCollection = async (name: string, spaceId: number) => {
    try {
        const result = await db.insert(collection).values({ name, spaceId }).returning()
        toast.success("Collection created")
        return result[0]
    } catch (error) {
        toast.error("Failed to create collection")
    }
}

export const useUpdateCollection = async (id: number, name: string) => {
    try {
        const result = await db.update(collection).set({ name }).where(eq(collection.id, id)).returning()
        toast.success("Collection updated")
        return result[0]
    } catch (error) {
        toast.error("Failed to update collection")
    }
}

export const useDeleteCollection = async (id: number) => {
    try {
        await db.delete(collection).where(eq(collection.id, id)).returning()
        toast.success("Collection deleted")
    } catch (error) {
        toast.error("Failed to delete collection")
    }
}
