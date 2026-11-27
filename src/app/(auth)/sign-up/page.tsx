import Link from "next/link";
import styles from "@/app/(auth)/auth.module.scss";
import SignUpForm from "./sign-up-form";

export default function SignUpPage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Sign Up</h1>
      <SignUpForm />
      <Link href="/sign-in" className={styles.link}>
        Already have an account? Sign In
      </Link>
    </main>
  );
}
