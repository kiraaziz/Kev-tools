import { db } from "@/database/provider"
import { toast } from "sonner"

export const getWorkspaceDetails = async (id: number, searchText: string = "") => {
    try {
        return await db.query.space.findFirst({
            where: {
                id: id,
            },
            with: {
                collection: {
                    where: {
                        OR: [
                            { name: { like: `%${searchText}%` } },
                            {
                                document: {
                                    name: { like: `%${searchText}%` },
                                }
                            }
                        ]
                    },
                    with: {
                        document: {
                            where: {
                                name: { like: `%${searchText}%` },
                            },
                            orderBy: {
                                order: "desc"
                            }
                        },
                        openTabs: {
                            with: {
                                document: true
                            },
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
