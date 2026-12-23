
import { db } from "@/database/provider"
import { collection } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const updateCollection = async (id: number, state: { [key: string]: any }, ignorFeedBack?: boolean) => {
    try {
        await db
            .update(collection)
            .set(state)
            .where(eq(collection.id, id))
        !ignorFeedBack && toast.success("Collection updated")
    } catch (error) {
        !ignorFeedBack && toast.error("Failed to update collection")
    }
}
