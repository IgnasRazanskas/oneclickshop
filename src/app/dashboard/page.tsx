import { requireSession } from "@/lib/session";
import SignOutButton from "./sign-out-button";

export default async function DashboardPage() {
  const session = await requireSession();

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard, {session.user.name}!</p>
      <p>Your plan: {session.user.plan}</p>
      <SignOutButton />
    </main>
  );
}
