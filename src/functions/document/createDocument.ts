
import { db } from "@/database/provider"
import { document } from "@/database/schema"
import { toast } from "sonner"

export const createDocument = async (name: string, collectionId: number, type?: string) => {
    try {
        const result = await db.insert(document).values({ name, collectionId, type: type || "empty" }).get()
        toast.success("Document created")
        return result
    } catch (error) {
        toast.error("Failed to create document")
    }
}
