"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import styles from "@/app/(auth)/auth.module.scss";

export default function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);

    const { error } = await authClient.signUp.email({
      name: String(formData.get("name")),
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

      <label id="name-label" htmlFor="name">
        Name
      </label>
      <input
        id="name"
        type="text"
        placeholder="Name"
        autoComplete="name"
        name="name"
        required
      />
      <label id="email-label" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        name="email"
        required
      />
      <label id="password-label" htmlFor="password">
        Password
      </label>
      <input
        id="password"
        type="password"
        minLength={8}
        autoComplete="new-password"
        name="password"
        required
      />
      <button type="submit" disabled={pending}>
        {pending ? "Signing Up..." : "Sign Up"}
      </button>
    </form>
  );
}
