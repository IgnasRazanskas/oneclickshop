import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import SignOutButton from "./sign-out-button";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard, {session.user.name}!</p>
      <p>Your plan: {session.user.plan}</p>
      <SignOutButton />
    </main>
  );
}
