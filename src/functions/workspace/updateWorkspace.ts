import { db } from "@/database/provider"
import { space } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const updateWorkspace = async (id: number, state: { [key: string]: any }, ignorFeedBack?: boolean) => {
    try {
        await db
            .update(space)
            .set(state)
            .where(eq(space.id, id))
        !ignorFeedBack && toast.success("Workspace updated")
    } catch (error) {
        toast.error("Failed to update workspace")
    }
}
