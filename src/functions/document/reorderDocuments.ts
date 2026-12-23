import { eq } from "drizzle-orm"
import { db } from "@/database/provider"
import { document } from "@/database/schema"

export const reorderDocuments = async (collectionId: number, ids: number[]) => {
    for (const [index, id] of ids.entries()) {
        await db.update(document).set({ collectionId, order: ids.length - index }).where(eq(document.id, id))
    }
}