import { defineRelations, sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const space = sqliteTable("space", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text(),
  date: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  timestamp: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
})

export const collection = sqliteTable("collection", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  name: text(),
  date: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  timestamp: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  spaceId: integer({ mode: "number" })
})

export const document = sqliteTable("document", {
  id: integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
  data: text({ mode: "json" }),
  date: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  timestamp: integer({ mode: "timestamp" }).default(sql`(CURRENT_TIMESTAMP)`),
  collectionId: integer({ mode: "number" })
})

export const realtions = defineRelations({ space, collection, document }, (r) => ({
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
    })
  },
  document: {
    collection: r.one.collection({
      from: r.document.collectionId,
      to: r.collection.id
    })
  }
}))