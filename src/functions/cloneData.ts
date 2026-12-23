import { db } from "@/database/provider"
import { collection, document, space } from "@/database/schema"

const freshDates = () => ({
    createdAt: new Date(),
    updatedAt: new Date()
})

export const cloneDocument = async (id: number, collectionId?: number, name?: string) => {
    const row = await db.query.document.findFirst({ where: { id } })
    if (!row) return

    const { id: _, ...data } = row
    const [newDocument] = await db.insert(document).values({
        ...data,
        ...freshDates(),
        collectionId: collectionId ?? data.collectionId,
        name: name ?? `${data.name} (copy)`
    }).returning()

    return newDocument
}

export const cloneCollection = async (id: number, spaceId?: number, name?: string) => {
    const row = await db.query.collection.findFirst({ where: { id }, with: { document: true } })
    if (!row) return

    const { id: _, document: documents, ...data } = row
    const [created] = await db.insert(collection).values({
        ...data,
        ...freshDates(),
        spaceId: spaceId ?? data.spaceId,
        name: name ?? `${data.name} (copy)`
    }).returning()

    for (const item of documents) {
        await cloneDocument(item.id, created.id, item.name)
    }

    return created
}

export const cloneWorkspace = async (id: number) => {
    const row = await db.query.space.findFirst({ where: { id }, with: { collection: true } })
    if (!row) return

    const { id: _, collection: collections, ...data } = row
    const [created] = await db.insert(space).values({
        ...data,
        ...freshDates(),
        name: `${data.name} (copy)`
    }).returning()

    for (const item of collections) {
        await cloneCollection(item.id, created.id, item.name)
    }

    return created
}