"use server";

import { and, eq, isNotNull } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { product, shop } from "@/db/schema";
import { env } from "@/env";
import { stripe } from "@/lib/stripe";

export async function buyProduct(productId: string) {
  const parsedProductId = z.uuid().safeParse(productId);
  if (parsedProductId.error) return { error: "This product is not available" };

  const [item] = await db
    .select({
      id: product.id,
      name: product.name,
      priceCents: product.priceCents,
      currency: product.currency,
      shopSlug: shop.slug,
    })
    .from(product)
    .innerJoin(shop, eq(product.shopId, shop.id))
    .where(
      and(
        eq(product.id, parsedProductId.data),
        eq(product.status, "published"),
        isNotNull(product.fileKey),
      ),
    )
    .limit(1);
  if (!item) return { error: "This product is not available" };

  const session = await stripe.checkout.sessions
    .create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: item.currency,
            unit_amount: item.priceCents,
            product_data: { name: item.name },
          },
        },
      ],
      metadata: { productId: item.id },
      success_url: `${env.BETTER_AUTH_URL}/checkout/success`,
      cancel_url: `${env.BETTER_AUTH_URL}/s/${item.shopSlug}`,
    })
    .catch((error) => {
      console.error("Stripe checkout failed", error);
      return null;
    });
  if (!session?.url) {
    return { error: "Checkout is not available, please try again" };
  }

  redirect(session.url);
}
