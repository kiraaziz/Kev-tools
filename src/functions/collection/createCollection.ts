
import { db } from "@/database/provider"
import { collection } from "@/database/schema"
import { toast } from "sonner"

export const createCollection = async (name: string, spaceId: number) => {
    try {
        await db
            .insert(collection)
            .values({ name, spaceId })
        toast.success("Collection created")
    } catch (error) {
        toast.error("Failed to create collection")
    }
}
