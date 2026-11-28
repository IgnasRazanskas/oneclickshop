import { requireSession } from "@/lib/session";
import SignOutButton from "./sign-out-button";
import { getUserShops } from "@/lib/shops";
import ShopsList from "./shops-list";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await requireSession();
  const shops = await getUserShops(session.user.id);

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard, {session.user.name}!</p>
      <p>Your plan: {session.user.plan}</p>
      <SignOutButton />

      <ShopsList shops={shops} plan={session.user.plan} />
    </main>
  );
}
