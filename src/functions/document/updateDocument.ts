
import { db } from "@/database/provider"
import { document } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const updateDocument = async (id: number, state: { [key: string]: any }, ignorFeedBack?: boolean) => {
    try {
        await db.update(document).set(state).where(eq(document.id, id))
        !ignorFeedBack && toast.success("Document updated")
    } catch (error) {
        !ignorFeedBack && toast.error("Failed to update document")
    }
}
