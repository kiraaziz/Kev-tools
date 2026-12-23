import { getWorkspaceDetails } from "@/functions/workspace";

export type collectionType = NonNullable<Awaited<ReturnType<typeof getWorkspaceDetails>>>["collection"][number]