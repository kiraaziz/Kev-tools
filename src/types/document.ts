import { getWorkspaceDetails } from "@/functions/workspace";

export type documentType = NonNullable<Awaited<ReturnType<typeof getWorkspaceDetails>>>["collection"][number]["document"][number]