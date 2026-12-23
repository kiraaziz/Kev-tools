import { defineRelations, sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const space = sqliteTable("space", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  savedState: text({mode: "json"}).default({}),
  createdAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
})

export const collection = sqliteTable("collection", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  order: integer().default(1),
  isOpen: integer({ mode: "boolean" }).default(true),
  createdAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  spaceId: integer({ mode: "number" })
})

export const document = sqliteTable("document", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  order: integer().default(1),
  name: text().notNull(),
  type: text().notNull(),
  createdAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  collectionId: integer({ mode: "number" })
})

export const documentContent = sqliteTable("documentContent", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  data: text({ mode: "json" }),
  createdAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  documentId: integer({ mode: "number" })
})

export const openTabs = sqliteTable("openTabs", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  order: integer().default(1),
  collectionId: integer({ mode: "number" }),
  documentId: integer({ mode: "number" })
})


export const realtions = defineRelations({ space, collection, document, documentContent, openTabs }, (r) => ({
  space: {
    collection: r.many.collection({
      from: r.space.id,
      to: r.collection.spaceId
    })
  },
  collection: {
    space: r.one.space({
      from: r.collection.spaceId,
      to: r.space.id
    }),
    document: r.many.document({
      from: r.collection.id,
      to: r.document.collectionId
    }),
    openTabs: r.many.openTabs({
      from: r.collection.id,
      to: r.openTabs.collectionId
    })
  },
  document: {
    collection: r.one.collection({
      from: r.document.collectionId,
      to: r.collection.id
    }),
    documentContent: r.one.documentContent({
      from: r.document.id,
      to: r.documentContent.documentId
    }),
    openTabs: r.many.openTabs({
      from: r.document.id,
      to: r.openTabs.documentId
    })
  },
  documentContent: {
    document: r.one.document({
      from: r.documentContent.documentId,
      to: r.document.id
    })
  },
  openTabs: {
    collection: r.one.collection({
      from: r.openTabs.collectionId,
      to: r.collection.id
    }),
    document: r.one.document({
      from: r.openTabs.documentId,
      to: r.document.id
    })
  }
}))