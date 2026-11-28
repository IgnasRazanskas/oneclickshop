import { requireSession } from "@/lib/session";
import CreateShopForm from "./create-shop-form";
import { Metadata } from "next";
import Link from "next/link";
import styles from "@/app/dashboard/dashboard.module.scss";

export const metadata: Metadata = { title: "New shop" };

export default async function NewShopPage() {
  await requireSession();

  return (
    <main className={`${styles.page} ${styles.narrow}`}>
      <Link className={styles.back} href="/dashboard">
        Back to dashboard
      </Link>
      <h1 className={styles.title}>New Shop</h1>
      <CreateShopForm />
    </main>
  );
}
