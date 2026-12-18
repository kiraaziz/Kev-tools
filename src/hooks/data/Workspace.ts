import { db } from "@/db/provider"
import { space } from "@/db/schema"
import { eq, sql } from "drizzle-orm"
import { toast } from "sonner"

export const useListWorkspace = async () => {
    try {
        const countSpace = await db.select({ count: sql`count(*)`.mapWith(Number) }).from(space)
        if (countSpace[0].count < 1) {
            await useCreateWorkspace("My Workspace")
        }

        return await db.query.space.findMany({
            orderBy: {
                timestamp: "desc"
            }
        })
    } catch (error) {
        toast.error("Failed to list workspaces")
    }
}

export const useGetWorkspace = async (id: number) => {
    try {
        return await db.query.space.findFirst({
            where: {
                id: id
            },
            with: {
                collection: {
                    with: {
                        document: {
                            orderBy: {
                                timestamp: "desc"
                            }
                        },
                    },
                    orderBy: {
                        timestamp: "desc"
                    }
                }
            }
        })
    } catch (error) {
        toast.error("Failed to get workspace")
    }
}

export const useCreateWorkspace = async (name: string) => {
    try {
        const result = await db.insert(space).values({ name }).returning()
        toast.success("Workspace created")
        return result[0]
    } catch (error) {
        toast.error("Failed to create workspace")
    }
}

export const useUpdateWorkspace = async (id: number, name: string) => {
    try {
        const result = await db.update(space).set({ name }).where(eq(space.id, id)).returning()
        toast.success("Workspace updated")
        return result[0]
    } catch (error) {
        toast.error("Failed to update workspace")
    }
}

export const useDeleteWorkspace = async (id: number) => {
    try {
        await db.delete(space).where(eq(space.id, id)).returning()
        toast.success("Workspace deleted")
    } catch (error) {
        toast.error("Failed to delete workspace")
    }
}