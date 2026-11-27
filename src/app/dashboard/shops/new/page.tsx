import { requireSession } from "@/lib/session";
import CreateShopForm from "./create-shop-form";

export default async function NewShopPage() {
  await requireSession();

  return (
    <main>
      <h1>New Shop</h1>
      <CreateShopForm />
    </main>
  );
}
