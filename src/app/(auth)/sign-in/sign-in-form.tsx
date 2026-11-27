"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "@/app/(auth)/auth.module.scss";
import { authClient } from "@/lib/auth-client";

export default function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);

    const { error } = await authClient.signIn.email({
      email: String(formData.get("email")),
      password: String(formData.get("password")),
    });

    setPending(false);

    if (error) {
      setError(error.message ?? "An unknown error occurred");
    } else {
      router.push("/dashboard");
      router.refresh();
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
        <label htmlFor="email">Email</label>
        <input
          className={styles.input}
          id="email"
          type="email"
          autoComplete="email"
          name="email"
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="password">Password</label>
        <input
          className={styles.input}
          id="password"
          type="password"
          minLength={8}
          autoComplete="current-password"
          name="password"
          required
        />
      </div>
      <button className={styles.button} type="submit" disabled={pending}>
        {pending ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}
