import { db } from "@/database/provider"
import { collection, document, space } from "@/database/schema"
import { sql } from "drizzle-orm"
import { toast } from "sonner"
import { createWorkspace } from "./createWorkspace"

export const listWorkspace = async () => {
    try {
        const countSpace = await db.select({ count: sql`count(*)`.mapWith(Number) }).from(space)
        if (countSpace[0].count < 1) {
            const workspace = await createWorkspace("My Workspace")

            const [collectionRecord] = await db.insert(collection).values({ name: "Untitled collection", spaceId: workspace?.id, }).returning()
            const [documentRecord] = await db.insert(document).values({ name: "Untitled", collectionId: collectionRecord.id, type: "empty" }).returning()

            await db.update(space).set({
                savedState: {
                    collection: collectionRecord.id,
                    document: documentRecord.id
                }
            }).where(sql`id = ${workspace?.id}`)
        }

        return await db.query.space.findMany({
            orderBy: {
                createdAt: "asc"
            }
        })
    } catch (error) {
        toast.error("Failed to list workspaces")
    }
}