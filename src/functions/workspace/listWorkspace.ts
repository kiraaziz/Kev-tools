import { db } from "@/database/provider"
import { space } from "@/database/schema"
import { sql } from "drizzle-orm"
import { toast } from "sonner"
import { createWorkspace } from "./createWorkspace"

export const listWorkspace = async () => {
    try {
        const countSpace = await db.select({ count: sql`count(*)`.mapWith(Number) }).from(space)
        if (countSpace[0].count < 1) {
            await createWorkspace("My Workspace")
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