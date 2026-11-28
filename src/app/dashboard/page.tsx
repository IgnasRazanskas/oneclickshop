import { requireSession } from "@/lib/session";
import SignOutButton from "./sign-out-button";
import { getUserShops } from "@/lib/shops";
import ShopsList from "./shops-list";
import { Metadata } from "next";
import styles from "./dashboard.module.scss";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await requireSession();
  const shops = await getUserShops(session.user.id);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Dashboard</h1>
          <p className={styles.meta}>
            Welcome to your dashboard, {session.user.name}!
          </p>
          <p className={styles.meta}>Your plan: {session.user.plan}</p>
        </div>
        <SignOutButton />
      </header>

      <ShopsList shops={shops} plan={session.user.plan} />
    </main>
  );
}
