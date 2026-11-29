import Link from "next/link";
import { getSession } from "@/lib/session";
import { FREE_SHOP_LIMIT } from "@/lib/validation/shop";
import { DOWNLOAD_LIMIT, DOWNLOAD_LINK_DAYS } from "@/lib/download-token";
import styles from "./page.module.scss";

const EXAMPLE_SHOP_URL = "/s/example-shop";
const REPOSITORY_URL = "https://github.com/IgnasRazanskas/oneclickshop";

export default async function Home() {
  const session = await getSession();

  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <Link href="/" className={styles.brand}>
          One Click Shop
        </Link>
        <nav className={styles.navLinks} aria-label="Account">
          {session ? (
            <Link href="/dashboard">Dashboard</Link>
          ) : (
            <>
              <Link href="/sign-in">Sign in</Link>
              <Link href="/sign-up">Sign up</Link>
            </>
          )}
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <h1 className={styles.title}>
            Sell digital downloads from your own shop
          </h1>
          <p className={styles.lead}>
            Create a shop, upload your files and get paid through Stripe. Buyers
            get a secure download link by email, and the platform takes no
            commission.
          </p>
          <div className={styles.actions}>
            <Link
              href={session ? "/dashboard" : "/sign-up"}
              className={styles.primary}
            >
              {session ? "Go to dashboard" : "Create your shop"}
            </Link>
            <Link href={EXAMPLE_SHOP_URL} className={styles.secondary}>
              See an example shop
            </Link>
          </div>
          <p className={styles.note}>
            The demo runs in Stripe test mode: pay with card 4242 4242 4242
            4242. Download emails are only delivered to the project owner in the
            demo.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="how-it-works">
          <h2 id="how-it-works" className={styles.sectionTitle}>
            How it works
          </h2>
          <ol className={styles.steps}>
            <li className={styles.step}>
              <h3 className={styles.stepTitle}>Create a shop</h3>
              <p className={styles.stepText}>
                Pick a name and a link like /s/your-shop.
              </p>
            </li>
            <li className={styles.step}>
              <h3 className={styles.stepTitle}>Add products</h3>
              <p className={styles.stepText}>
                Upload a file, set a price and publish when it’s ready.
              </p>
            </li>
            <li className={styles.step}>
              <h3 className={styles.stepTitle}>Get paid</h3>
              <p className={styles.stepText}>
                Buyers pay with Stripe and receive their download link by email.
              </p>
            </li>
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="free-plan">
          <h2 id="free-plan" className={styles.sectionTitle}>
            Free plan
          </h2>
          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Shops</dt>
              <dd>{FREE_SHOP_LIMIT}</dd>
            </div>
            <div className={styles.fact}>
              <dt>Commission</dt>
              <dd>0%</dd>
            </div>
            <div className={styles.fact}>
              <dt>Download links</dt>
              <dd>
                {DOWNLOAD_LINK_DAYS} days, {DOWNLOAD_LIMIT} downloads
              </dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className={styles.footer}>
        Portfolio project. <a href={REPOSITORY_URL}>Source on GitHub</a>
      </footer>
    </div>
  );
}
