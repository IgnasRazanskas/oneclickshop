import { getShopBySlug } from "@/lib/shops";
import { Metadata } from "next";
import { notFound } from "next/navigation";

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
    <main>
      <h1>{shop.name}</h1>
      {shop.description && <p>{shop.description}</p>}
    </main>
  );
}
