"use server";

import { put } from "@vercel/blob";
import { and, eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { product, productStatusEnum, shop } from "@/db/schema";
import { requireSession } from "@/lib/session";
import { getOwnedShop } from "@/lib/shops";
import { MAX_FILE_SIZE, productSchema } from "@/lib/validation/product";

export async function createProduct(shopId: string, formData: FormData) {
  const session = await requireSession();

  const parsedShopId = z.uuid().safeParse(shopId);
  if (parsedShopId.error) return { error: "Invalid shop id" };

  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    price: formData.get("price"),
  });
  if (parsed.error) return { error: parsed.error.issues[0].message };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Choose a file" };
  }
  if (file.size > MAX_FILE_SIZE) {
    return { error: "The file is too large (max 4 MB)" };
  }

  const ownedShop = await getOwnedShop(parsedShopId.data, session.user.id);
  if (!ownedShop) return { error: "Shop does not exist" };

  const blob = await put(`products/${ownedShop.id}/${file.name}`, file, {
    access: "private",
    addRandomSuffix: true,
    contentType: file.type || "application/octet-stream",
  }).catch((error) => {
    console.error("File upload failed", error);
    return null;
  });
  if (!blob) return { error: "Upload failed, please try again" };

  await db.insert(product).values({
    shopId: ownedShop.id,
    name: parsed.data.name,
    description: parsed.data.description,
    priceCents: parsed.data.price,
    fileKey: blob.pathname,
    fileName: file.name,
    fileType: file.type,
    fileSize: file.size,
  });

  revalidatePath(`/dashboard/shops/${ownedShop.id}`);
}

export async function updateProductStatus(productId: string, status: string) {
  const session = await requireSession();

  const parsed = z
    .object({
      productId: z.uuid(),
      status: z.enum(productStatusEnum.enumValues),
    })
    .safeParse({ productId, status });
  if (parsed.error) return { error: "Invalid request" };

  const ownedShopIds = db
    .select({ id: shop.id })
    .from(shop)
    .where(eq(shop.ownerId, session.user.id));

  const updated = await db
    .update(product)
    .set({ status: parsed.data.status })
    .where(
      and(
        eq(product.id, parsed.data.productId),
        inArray(product.shopId, ownedShopIds),
      ),
    )
    .returning({ shopId: product.shopId });

  if (updated.length === 0) return { error: "Product does not exist" };

  revalidatePath(`/dashboard/shops/${updated[0].shopId}`);
}
