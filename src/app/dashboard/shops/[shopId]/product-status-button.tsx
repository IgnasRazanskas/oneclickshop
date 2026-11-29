"use client";

import { useState } from "react";
import styles from "@/app/dashboard/dashboard.module.scss";
import { updateProductStatus } from "./actions";

export default function ProductStatusButton({
  productId,
  productName,
  nextStatus,
  label,
  danger = false,
}: {
  productId: string;
  productName: string;
  nextStatus: "draft" | "published" | "archived";
  label: string;
  danger?: boolean;
}) {
  const [pending, setPending] = useState(false);

  return (
    <button
      className={danger ? styles.dangerButton : styles.secondaryButton}
      type="button"
      disabled={pending}
      aria-label={`${label} ${productName}`}
      onClick={async () => {
        if (
          nextStatus === "archived" &&
          !confirm(
            `Archive "${productName}"? It will be hidden from your shop.`,
          )
        ) {
          return;
        }
        setPending(true);
        const result = await updateProductStatus(productId, nextStatus);
        if (result?.error) alert(result.error);
        setPending(false);
      }}
    >
      {label}
    </button>
  );
}
