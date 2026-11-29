import "server-only";
import { and, desc, eq } from "drizzle-orm";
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

export async function getOwnedShop(shopId: string, ownerId: string) {
  const [row] = await db
    .select({ id: shop.id, name: shop.name, slug: shop.slug })
    .from(shop)
    .where(and(eq(shop.id, shopId), eq(shop.ownerId, ownerId)))
    .limit(1);

  return row ?? null;
}

export const getShopBySlug = cache(async (slug: string) => {
  const [row] = await db
    .select({ id: shop.id, name: shop.name, description: shop.description })
    .from(shop)
    .where(eq(shop.slug, slug))
    .limit(1);

  return row ?? null;
});
