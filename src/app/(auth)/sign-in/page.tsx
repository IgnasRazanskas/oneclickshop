import Link from "next/link";
import styles from "@/app/(auth)/auth.module.scss";
import SignInForm from "./sign-in-form";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Sign In</h1>
      <SignInForm />
      <Link href="/sign-up" className={styles.link}>
        Don’t have an account? Sign Up
      </Link>
    </main>
  );
}
