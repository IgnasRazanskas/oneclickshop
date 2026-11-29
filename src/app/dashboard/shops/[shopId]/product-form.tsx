"use client";

import { useState } from "react";
import formStyles from "@/styles/form.module.scss";
import { MAX_FILE_SIZE } from "@/lib/validation/product";
import { createProduct } from "./actions";

export default function ProductForm({ shopId }: { shopId: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const file = formData.get("file");
    if (file instanceof File && file.size > MAX_FILE_SIZE) {
      setError("The file is too large (max 4 MB)");
      return;
    }

    setError(null);
    setPending(true);

    const result = await createProduct(shopId, formData);

    if (result?.error) {
      setError(result.error);
    } else {
      form.reset();
    }
    setPending(false);
  }

  return (
    <form onSubmit={handleSubmit} className={formStyles.form}>
      {error && (
        <p role="alert" className={formStyles.error}>
          {error}
        </p>
      )}

      <div className={formStyles.field}>
        <label htmlFor="product-name">Name</label>
        <input
          className={formStyles.input}
          id="product-name"
          name="name"
          type="text"
          maxLength={80}
          required
        />
      </div>
      <div className={formStyles.field}>
        <label htmlFor="product-price">Price (EUR)</label>
        <input
          className={formStyles.input}
          id="product-price"
          name="price"
          type="text"
          inputMode="decimal"
          placeholder="9.99"
          aria-describedby="price-hint"
          required
        />
        <p id="price-hint" className={formStyles.hint}>
          Minimum 0.50
        </p>
      </div>
      <div className={formStyles.field}>
        <label htmlFor="product-description">Description</label>
        <textarea
          className={formStyles.input}
          id="product-description"
          name="description"
          maxLength={1000}
        />
      </div>
      <div className={formStyles.field}>
        <label htmlFor="product-file">File</label>
        <input
          id="product-file"
          name="file"
          type="file"
          aria-describedby="file-hint"
          required
        />
        <p id="file-hint" className={formStyles.hint}>
          Max 4 MB. Buyers get it after paying.
        </p>
      </div>
      <button className={formStyles.button} type="submit" disabled={pending}>
        {pending ? "Uploading..." : "Add product"}
      </button>
    </form>
  );
}
