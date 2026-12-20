import { db } from "@/database/provider"
import { toast } from "sonner"

export const getWorkspaceDetails = async (id: number) => {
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
                                order: "desc"
                            }
                        },
                    },
                    orderBy: {
                        order: "desc"
                    }
                }
            }
        })
    } catch (error) {
        toast.error("Failed to get workspace")
    }
}
