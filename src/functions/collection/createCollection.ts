
import { db } from "@/database/provider"
import { collection } from "@/database/schema"
import { toast } from "sonner"

export const createCollection = async (name: string, spaceId: number) => {
    try {
        const [collectionRecord] = await db
            .insert(collection)
            .values({ name, spaceId }).returning()
        toast.success("Collection created")

        return collectionRecord
    } catch (error) {
        toast.error("Failed to create collection")
    }
}
