import { requireSession } from "@/lib/session";
import CreateShopForm from "./create-shop-form";
import { Metadata } from "next";

export const metadata: Metadata = { title: "New shop" };

export default async function NewShopPage() {
  await requireSession();

  return (
    <main>
      <h1>New Shop</h1>
      <CreateShopForm />
    </main>
  );
}
