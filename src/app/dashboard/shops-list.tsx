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
              <div className={styles.shop}>
                <Link className={styles.shopName} href={`/s/${shop.slug}`}>
                  {shop.name}
                </Link>
                <span className={styles.shopUrl}>/s/{shop.slug}</span>
              </div>
              <DeleteShopButton onError={setError} shop={shop} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
