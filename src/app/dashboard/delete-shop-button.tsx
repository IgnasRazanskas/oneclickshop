"use client";

import { useState } from "react";
import type { ShopListEntry } from "./shops-list";
import { deleteShop } from "./shops/actions";
import styles from "./dashboard.module.scss";

export default function DeleteShopButton({
  shop,
  onError,
}: {
  shop: ShopListEntry;
  onError: (message: string | null) => void;
}) {
  const [pending, setPending] = useState(false);

  return (
    <button
      className={styles.dangerButton}
      disabled={pending}
      type="button"
      aria-label={`Delete ${shop.name}`}
      onClick={async () => {
        if (confirm(`Do you want to delete "${shop.name}"?`)) {
          setPending(true);
          onError(null);
          const result = await deleteShop(shop.id);
          if (result?.error) {
            onError(`Error with shop "${shop.name}": ${result.error}`);
          }
          setPending(false);
        }
      }}
    >
      Delete
    </button>
  );
}
