import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { shop } from "@/db/schema";

export async function getUserShops(ownerId: string) {
  const shops = await db
    .select({ id: shop.id, name: shop.name, slug: shop.slug })
    .from(shop)
    .where(eq(shop.ownerId, ownerId))
    .orderBy(desc(shop.createdAt));

  return shops;
}
