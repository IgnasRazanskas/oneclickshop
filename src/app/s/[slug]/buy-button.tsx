"use client";

import { useState } from "react";
import styles from "./shop.module.scss";
import { buyProduct } from "./actions";

export default function BuyButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <>
      <button
        className={styles.buyButton}
        type="button"
        disabled={pending}
        aria-label={`Buy ${productName}`}
        onClick={async () => {
          setError(null);
          setPending(true);
          const result = await buyProduct(productId);
          if (result?.error) {
            setError(result.error);
            setPending(false);
          }
        }}
      >
        {pending ? "Redirecting..." : "Buy"}
      </button>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </>
  );
}
