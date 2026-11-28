"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import styles from "./dashboard.module.scss";

export default function SignOutButton() {
  const router = useRouter();
  return (
    <button
      className={styles.secondaryButton}
      type="button"
      onClick={async () => {
        await authClient.signOut();
        router.push("/");
        router.refresh();
      }}
    >
      Sign Out
    </button>
  );
}
