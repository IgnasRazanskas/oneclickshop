"use client";

import { useState } from "react";
import Link from "next/link";
import DeleteShopButton from "./delete-shop-button";
import { FREE_SHOP_LIMIT } from "@/lib/validation/shop";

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
    <div>
      <h2>Your shops</h2>
      <p>
        {plan !== "premium"
          ? `${shops.length} out of ${FREE_SHOP_LIMIT} shops`
          : `${shops.length} shops`}
      </p>
      {canCreate ? (
        <Link href="/dashboard/shops/new">Create new shop</Link>
      ) : (
        <p>You reached your limit</p>
      )}

      {error && <p role="alert">{error}</p>}

      {shops.length === 0 ? (
        <p>You don’t have any shops created</p>
      ) : (
        <ul>
          {shops.map((shop) => (
            <li key={shop.id}>
              <Link href={`/s/${shop.slug}`}>{shop.name}</Link>
              <DeleteShopButton onError={setError} shop={shop} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
