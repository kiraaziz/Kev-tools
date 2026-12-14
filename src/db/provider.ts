import { defineRelations } from "drizzle-orm";
import { drizzle } from "drizzle-orm/sqlite-proxy";
import Database from "@tauri-apps/plugin-sql";
import * as schema from "../db/schema";

// to change this shit later
export const sqlite = await Database.load(import.meta.env.VITE_DATABASE_FILE_NAME);

const relations = defineRelations(schema);

const query = async (sql: string, params: unknown[], rowMode: "array" | "object" | undefined) => {
    const rows = await sqlite.select<Record<string, unknown>[]>(sql, params);
    return rowMode === "object" ? rows : rows.map((row) => Object.values(row));
};

export const db = drizzle(
    {
        run: (sql, params) => sqlite.execute(sql, params),
        all: (sql, params, rowMode) => query(sql, params, rowMode) as any,
        get: async (sql, params, rowMode) => (await query(sql, params, rowMode))[0] as any,
    },
    { relations, logger: true }
);