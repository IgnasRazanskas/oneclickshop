import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireSession } from "@/lib/session";
import { getOwnedShop } from "@/lib/shops";
import { getShopProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import styles from "@/app/dashboard/dashboard.module.scss";
import ProductForm from "./product-form";
import ProductStatusButton from "./product-status-button";

export const metadata: Metadata = { title: "Manage shop" };

export default async function ManageShopPage({
  params,
}: PageProps<"/dashboard/shops/[shopId]">) {
  const session = await requireSession();
  const { shopId } = await params;

  if (!z.uuid().safeParse(shopId).success) notFound();

  const shop = await getOwnedShop(shopId, session.user.id);
  if (!shop) notFound();

  const products = await getShopProducts(shop.id);

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/dashboard">
        Back to dashboard
      </Link>
      <header className={styles.header}>
        <div>
          <h1>{shop.name}</h1>
          <p className={styles.meta}>
            <Link href={`/s/${shop.slug}`}>/s/{shop.slug}</Link>
          </p>
        </div>
      </header>

      <section>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Products</h2>
        </div>
        {products.length === 0 ? (
          <p className={styles.empty}>No products yet</p>
        ) : (
          <ul className={styles.list}>
            {products.map((product) => (
              <li key={product.id} className={styles.item}>
                <div className={styles.itemBody}>
                  <span className={styles.itemTitle}>{product.name}</span>
                  <span className={styles.itemMeta}>
                    {formatPrice(product.priceCents, product.currency)} ·{" "}
                    {product.status} · {product.fileName}
                  </span>
                </div>
                <div className={styles.actions}>
                  {product.status === "published" ? (
                    <ProductStatusButton
                      productId={product.id}
                      productName={product.name}
                      nextStatus="draft"
                      label="Unpublish"
                    />
                  ) : (
                    <ProductStatusButton
                      productId={product.id}
                      productName={product.name}
                      nextStatus="published"
                      label="Publish"
                    />
                  )}
                  <ProductStatusButton
                    productId={product.id}
                    productName={product.name}
                    nextStatus="archived"
                    label="Archive"
                    danger
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={`${styles.sectionTitle} ${styles.title}`}>
          Add product
        </h2>
        <div className={styles.narrow}>
          <ProductForm shopId={shop.id} />
        </div>
      </section>
    </main>
  );
}
