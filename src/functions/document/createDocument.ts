
import { db } from "@/database/provider"
import { document } from "@/database/schema"
import { toast } from "sonner"

export const createDocument = async (name: string, collectionId: number, type?: string) => {
    try {
        await db
            .insert(document)
            .values({ name, collectionId, type: type || "empty" })
        toast.success("Document created")
    } catch (error) {
        toast.error("Failed to create document")
    }
}
