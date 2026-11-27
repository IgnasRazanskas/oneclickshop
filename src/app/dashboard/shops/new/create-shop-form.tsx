"use client";

import { useState } from "react";
import styles from "@/app/(auth)/auth.module.scss";
import { createShop } from "../actions";

export default function CreateShopForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);

    const shopInput = {
      name: String(formData.get("name")),
      slug: String(formData.get("slug")),
      description: String(formData.get("description")) || undefined,
    };

    const result = await createShop(shopInput);

    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input
          className={styles.input}
          id="name"
          type="text"
          maxLength={60}
          name="name"
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="slug">Slug</label>
        <input
          className={styles.input}
          id="slug"
          type="text"
          minLength={3}
          maxLength={40}
          placeholder="shop123"
          name="slug"
          aria-describedby="slug-hint"
          required
        />
        <p id="slug-hint">Your shop will be at /s/your-slug</p>
      </div>
      <div className={styles.field}>
        <label htmlFor="description">Description</label>
        <textarea
          className={styles.input}
          id="description"
          maxLength={500}
          name="description"
        />
      </div>
      <button className={styles.button} type="submit" disabled={pending}>
        {pending ? "Creating shop..." : "Create shop"}
      </button>
    </form>
  );
}
