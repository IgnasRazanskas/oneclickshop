import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublishedProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { getShopBySlug } from "@/lib/shops";
import BuyButton from "./buy-button";
import styles from "./shop.module.scss";

export async function generateMetadata({
  params,
}: PageProps<"/s/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const shop = await getShopBySlug(slug);

  if (!shop) {
    return {
      title: "Shop not found",
    };
  }

  return {
    title: shop.name,
    description: shop.description,
  };
}

export default async function ShopPage({ params }: PageProps<"/s/[slug]">) {
  const { slug } = await params;
  const shop = await getShopBySlug(slug);
  if (!shop) notFound();

  const products = await getPublishedProducts(shop.id);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>{shop.name}</h1>
        {shop.description && (
          <p className={styles.description}>{shop.description}</p>
        )}
      </header>

      {products.length === 0 ? (
        <p className={styles.empty}>This shop has no products yet.</p>
      ) : (
        <ul className={styles.products}>
          {products.map((product) => (
            <li key={product.id} className={styles.product}>
              <div>
                <h2 className={styles.productName}>{product.name}</h2>
                {product.description && (
                  <p className={styles.productDescription}>
                    {product.description}
                  </p>
                )}
              </div>
              <div className={styles.productAside}>
                <p className={styles.price}>
                  {formatPrice(product.priceCents, product.currency)}
                </p>
                <BuyButton productId={product.id} productName={product.name} />
              </div>
            </li>
          ))}
        </ul>
      )}

      <footer className={styles.footer}>
        Made with <Link href="/">One Click Shop</Link>
      </footer>
    </main>
  );
}
