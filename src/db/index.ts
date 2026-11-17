import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "@/env";

const globalForDb = globalThis as unknown as {
  db: ReturnType<typeof drizzle> | undefined;
};

export const db =
  globalForDb.db ??
  drizzle({
    connection: env.DATABASE_URL,
    casing: "snake_case",
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.db = db;
}
