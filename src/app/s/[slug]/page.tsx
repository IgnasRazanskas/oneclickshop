import { getShopBySlug } from "@/lib/shops";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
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

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>{shop.name}</h1>
        {shop.description && (
          <p className={styles.description}>{shop.description}</p>
        )}
      </header>

      <p className={styles.empty}>This shop has no products yet.</p>

      <footer className={styles.footer}>
        Made with <Link href="/">One Click Shop</Link>
      </footer>
    </main>
  );
}
