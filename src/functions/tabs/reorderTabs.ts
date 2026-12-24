import { eq } from "drizzle-orm"
import { db } from "@/database/provider"
import { openTabs } from "@/database/schema"

export const reorderTabs = async (ids: number[]) => {
    for (const [index, id] of ids.entries()) {
        await db.update(openTabs).set({ order: ids.length - index }).where(eq(openTabs.id, id))
    }
}