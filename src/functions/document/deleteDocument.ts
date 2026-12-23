
import { db } from "@/database/provider"
import { document } from "@/database/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

export const deleteDocument = async (id: number) => {
    try {
        await db
            .delete(document)
            .where(eq(document.id, id))
        toast.success("Document deleted")
    } catch (error) {
        toast.error("Failed to delete document")
    }
}
