import "server-only";
import { and, asc, desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { product } from "@/db/schema";

export async function getShopProducts(shopId: string) {
  return db
    .select({
      id: product.id,
      name: product.name,
      priceCents: product.priceCents,
      currency: product.currency,
      status: product.status,
      fileName: product.fileName,
    })
    .from(product)
    .where(and(eq(product.shopId, shopId), ne(product.status, "archived")))
    .orderBy(desc(product.createdAt));
}

export async function getPublishedProducts(shopId: string) {
  return db
    .select({
      id: product.id,
      name: product.name,
      description: product.description,
      priceCents: product.priceCents,
      currency: product.currency,
    })
    .from(product)
    .where(and(eq(product.shopId, shopId), eq(product.status, "published")))
    .orderBy(asc(product.createdAt));
}
