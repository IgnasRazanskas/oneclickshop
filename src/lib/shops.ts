import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { shop } from "@/db/schema";
import { cache } from "react";

export async function getUserShops(ownerId: string) {
  const shops = await db
    .select({ id: shop.id, name: shop.name, slug: shop.slug })
    .from(shop)
    .where(eq(shop.ownerId, ownerId))
    .orderBy(desc(shop.createdAt));

  return shops;
}

export const getShopBySlug = cache(async (slug: string) => {
  const [row] = await db
    .select({ name: shop.name, description: shop.description })
    .from(shop)
    .where(eq(shop.slug, slug))
    .limit(1);

  return row ?? null;
});
