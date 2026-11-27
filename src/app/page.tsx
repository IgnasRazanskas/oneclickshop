import Link from "next/link";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>One Click Shop</h1>
      <p className={styles.description}>
        Any user can create their own shops (free user up to 3 shops), sell
        digital items on it and keep 100% of each sale.
      </p>
      <div className={styles.links}>
        <Link href="/sign-up" className={styles.link}>
          Sign Up
        </Link>
        <Link href="/sign-in" className={styles.link}>
          Sign In
        </Link>
      </div>
    </main>
  );
}
