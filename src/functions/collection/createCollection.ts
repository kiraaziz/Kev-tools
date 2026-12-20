
import { db } from "@/database/provider"
import { collection } from "@/database/schema"
import { toast } from "sonner"

export const createCollection = async (name: string, spaceId: number) => {
    try {
        const result = await db.insert(collection).values({ name, spaceId }).get()
        toast.success("Collection created")
        return result
    } catch (error) {
        toast.error("Failed to create collection")
    }
}
 