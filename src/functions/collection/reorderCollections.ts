import { eq } from "drizzle-orm"
import { db } from "@/database/provider"
import { collection } from "@/database/schema"

export const reorderCollections = async (ids: number[]) => {
    for (const [index, id] of ids.entries()) {
        await db.update(collection).set({ order: ids.length - index }).where(eq(collection.id, id))
    }
}