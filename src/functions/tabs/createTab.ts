import { db } from "@/database/provider"
import { openTabs } from "@/database/schema"
import { toast } from "sonner"

export const createTab = async (collectionId: number, documentId: number | null) => {
    try {

        // -1 mean open root of collection
        const alreadyOpen = await db.query.openTabs.findFirst({
            where: {
                collectionId: collectionId,
                documentId: documentId || -1
            }
        })

        if (!alreadyOpen) { 
            await db.insert(openTabs).values({ collectionId, documentId })
        }

    } catch (error) {
        console.log(error)
        toast.error("Failed to open tab")
    }
}
