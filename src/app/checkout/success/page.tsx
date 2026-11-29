import type { Metadata } from "next";
import Link from "next/link";
import { DOWNLOAD_LIMIT, DOWNLOAD_LINK_DAYS } from "@/lib/download-token";
import styles from "@/app/s/[slug]/shop.module.scss";

export const metadata: Metadata = { title: "Thank you" };

export default function CheckoutSuccessPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>Thank you for your purchase</h1>
        <p className={styles.description}>
          We sent the download link to the email you used at checkout. The link
          works {DOWNLOAD_LIMIT} times and expires in {DOWNLOAD_LINK_DAYS} days.
        </p>
      </header>
      <Link href="/">Back to One Click Shop</Link>
    </main>
  );
}
