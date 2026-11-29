import { eq } from "drizzle-orm";
import type Stripe from "stripe";
import { db } from "@/db";
import { order, product, shop } from "@/db/schema";
import { env } from "@/env";
import { stripe } from "@/lib/stripe";
import { sendDownloadEmail } from "@/lib/email";
import { createDownloadToken, DOWNLOAD_LINK_DAYS } from "@/lib/download-token";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      env.STRIPE_WEBHOOK_SECRET,
    );
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    await handleCompletedCheckout(event.data.object);
  }

  return new Response(null, { status: 200 });
}

async function handleCompletedCheckout(session: Stripe.Checkout.Session) {
  const productId = session.metadata?.productId;
  const buyerEmail = session.customer_details?.email;
  if (session.payment_status !== "paid" || !productId || !buyerEmail) return;

  const [item] = await db
    .select({ name: product.name, shopName: shop.name })
    .from(product)
    .innerJoin(shop, eq(product.shopId, shop.id))
    .where(eq(product.id, productId))
    .limit(1);
  if (!item) return;

  const { token, hash } = createDownloadToken();
  const expiresAt = new Date(
    Date.now() + DOWNLOAD_LINK_DAYS * 24 * 60 * 60 * 1000,
  );

  const created = await db
    .insert(order)
    .values({
      productId,
      buyerEmail,
      amountCents: session.amount_total ?? 0,
      currency: session.currency ?? "eur",
      status: "paid",
      stripeSessionId: session.id,
      paidAt: new Date(),
      downloadTokenHash: hash,
      downloadExpiresAt: expiresAt,
    })
    .onConflictDoNothing({ target: order.stripeSessionId })
    .returning({ id: order.id });

  if (created.length === 0) return;

  await sendDownloadEmail({
    to: buyerEmail,
    productName: item.name,
    shopName: item.shopName,
    downloadUrl: `${env.BETTER_AUTH_URL}/download/${token}`,
  }).catch((error) => console.error("Download email failed", error));
}
