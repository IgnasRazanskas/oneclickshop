import Link from "next/link";
import styles from "./shop.module.scss";

export default function ShopNotFound() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>Shop not found</h1>
        <p className={styles.description}>
          This shop doesn’t exist or was deleted.
        </p>
      </header>
      <Link href="/">Go to One Click Shop</Link>
    </main>
  );
}
