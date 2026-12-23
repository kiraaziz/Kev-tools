
import { db } from "@/database/provider"
import { collection } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const closeAllCollection = async (activeWorkspace: number, ignorFeedBack?: boolean) => {
    try {
        await db
            .update(collection)
            .set({ isOpen: false })
            .where(eq(collection.spaceId, activeWorkspace))
        !ignorFeedBack && toast.success("Collection updated")
    } catch (error) {
        !ignorFeedBack && toast.error("Failed to update collection")
    }
}
