"use client";

import { useState } from "react";
import Link from "next/link";
import DeleteShopButton from "./delete-shop-button";
import { FREE_SHOP_LIMIT } from "@/lib/validation/shop";
import styles from "./dashboard.module.scss";

export type ShopListEntry = {
  id: string;
  name: string;
  slug: string;
};

export default function ShopsList({
  shops,
  plan,
}: {
  shops: ShopListEntry[];
  plan: "free" | "premium";
}) {
  const [error, setError] = useState<string | null>(null);

  const canCreate = plan === "premium" || shops.length < FREE_SHOP_LIMIT;
  return (
    <section>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.sectionTitle}>Your shops</h2>
          <p className={styles.count}>
            {plan !== "premium"
              ? `${shops.length} out of ${FREE_SHOP_LIMIT} shops`
              : `${shops.length} shops`}
          </p>
        </div>
        {canCreate ? (
          <Link className={styles.primaryLink} href="/dashboard/shops/new">
            Create new shop
          </Link>
        ) : (
          <p className={styles.limit}>You reached your limit</p>
        )}
      </div>

      {error && (
        <p role="alert" className={styles.alert}>
          {error}
        </p>
      )}

      {shops.length === 0 ? (
        <p className={styles.empty}>You don’t have any shops created</p>
      ) : (
        <ul className={styles.list}>
          {shops.map((shop) => (
            <li key={shop.id} className={styles.item}>
              <div className={styles.itemBody}>
                <Link
                  className={styles.itemTitle}
                  href={`/dashboard/shops/${shop.id}`}
                >
                  {shop.name}
                </Link>
                <Link className={styles.itemMeta} href={`/s/${shop.slug}`}>
                  /s/{shop.slug}
                </Link>
              </div>
              <DeleteShopButton onError={setError} shop={shop} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
