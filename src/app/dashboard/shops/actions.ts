"use server";

import { and, count, eq } from "drizzle-orm";
import { order, product, shop, user } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { requireSession } from "@/lib/session";
import { FREE_SHOP_LIMIT, ShopInput, shopSchema } from "@/lib/validation/shop";
import { z } from "zod";

export async function createShop(input: ShopInput) {
  const session = await requireSession();

  const parsed = shopSchema.safeParse(input);
  if (parsed.error) {
    return { error: parsed.error.issues[0].message };
  }

  const result = await db.transaction(async (tx) => {
    const [owner] = await tx
      .select({ plan: user.plan })
      .from(user)
      .where(eq(user.id, session.user.id))
      .for("update");

    const [{ value: shopCount }] = await tx
      .select({ value: count() })
      .from(shop)
      .where(eq(shop.ownerId, session.user.id));

    if (owner.plan === "free" && shopCount >= FREE_SHOP_LIMIT) {
      return { error: `The free plan allows up to ${FREE_SHOP_LIMIT} shops` };
    }

    const created = await tx
      .insert(shop)
      .values({ ownerId: session.user.id, ...parsed.data })
      .onConflictDoNothing({ target: shop.slug })
      .returning({ id: shop.id });

    if (created.length === 0) {
      return { error: "This URL is taken" };
    }

    return null;
  });

  if (result) return result;

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function deleteShop(shopId: string) {
  const session = await requireSession();

  const parsedShopId = z.uuid().safeParse(shopId);

  if (parsedShopId.error) return { error: "Invalid shop id" };

  const [{ value: orderCount }] = await db
    .select({ value: count() })
    .from(order)
    .innerJoin(product, eq(order.productId, product.id))
    .where(eq(product.shopId, parsedShopId.data));

  if (orderCount > 0) {
    return { error: "Shops with orders can’t be deleted" };
  }

  const result = await db
    .delete(shop)
    .where(
      and(eq(shop.ownerId, session.user.id), eq(shop.id, parsedShopId.data)),
    )
    .returning({ id: shop.id });

  if (result.length === 0) {
    return { error: "Shop does not exist" };
  }

  revalidatePath("/dashboard");
}
