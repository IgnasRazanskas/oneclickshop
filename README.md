# One Click Shop

One Click Shop lets anyone create an online shop and sell digital products, with no commission taken by the platform.

This is a portfolio project and is still in development.

![CI](https://github.com/IgnasRazanskas/oneclickshop/actions/workflows/ci.yml/badge.svg)

## Demo

Live demo: [oneclickshop.vercel.app](https://oneclickshop.vercel.app) · Example shop: [/s/example-shop](https://oneclickshop.vercel.app/s/example-shop)

Payments run in Stripe test mode: use card `4242 4242 4242 4242` with any future date and CVC. Download emails are sent with Resend's test sender, so in the demo they are only delivered to the project owner's address.

## Screenshots

![Homepage](docs/screenshots/home.png)
![Public shop page](docs/screenshots/shop.png)
![Shop dashboard](docs/screenshots/dashboard.png)
![Stripe test checkout](docs/screenshots/checkout.png)

## Features

- [x] Accounts
- [x] Shops
- [x] Digital products
- [x] Stripe checkout (test mode)
- [x] Secure download links
- [ ] Premium subdomains

## Tech stack

- Next.js (App Router): server-side rendering makes public shop pages fast and indexable by search engines, and routing and server code live in one project.
- React: component based UI and biggest selection of libraries.
- TypeScript: catches type errors before the code runs, and makes refactoring safer.
- SCSS modules: scoped styles and full control over CSS.
- PostgreSQL (in Docker): relational database, Docker gives everyone the same version with one command.
- Drizzle ORM: type safe queries, migrations as SQL files
- Vercel Blob (private store): product files have no public URL and are only served after a check on the server.
- Better Auth: email/password authentication with database sessions stored in Postgres, no auth code written from scratch.
- Zod: validates environment variables at startup and all server action input.
- Jest + React Testing Library: test and check behavior the way users experience.
- ESLint and Prettier: keep the code consistent and catch problems early.
- GitHub Actions: runs all checks on every push and pull request, so problems are caught before they are merged.
- Stripe Checkout (test mode): hosted payment page, so card details never touch this app.
- Resend: sends the download link to the buyer's email.

## Deployment

The app runs on Vercel with a Neon Postgres database, both in Frankfurt so database queries stay in the same region. Every merge to `main` deploys automatically, and pull requests get preview deployments.

## Testing

Unit tests cover the shop and product validation rules, price parsing and formatting, and download token hashing. Run them with `npm test`. CI runs lint, formatting, type checks, tests and a production build on every pull request.

## Getting started

Requires Node 24 (see `.nvmrc`), Docker Desktop, and free Vercel (Blob storage), Stripe (test mode) and Resend accounts.

1. `git clone https://github.com/IgnasRazanskas/oneclickshop`
2. `cd oneclickshop`
3. `npm ci`
4. Copy the environment file: `cp .env.example .env.local`
5. Generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` and paste it as `BETTER_AUTH_SECRET` in `.env.local`
6. Create a private Blob store in Vercel (Storage -> Blob) and paste its `BLOB_READ_WRITE_TOKEN` in `.env.local`
7. Add a Stripe test secret key (`sk_test_...`) and a Resend API key to `.env.local`
8. Forward Stripe webhooks to your machine with the Stripe CLI: `stripe listen --events checkout.session.completed --forward-to localhost:3000/api/stripe/webhook`, and paste the printed `whsec_...` as `STRIPE_WEBHOOK_SECRET`
9. `npm run db:up`
10. `npm run db:migrate`
11. `npm run dev`
12. Open [http://localhost:3000](http://localhost:3000)

## Scripts

| Script         | Description                                      |
| -------------- | ------------------------------------------------ |
| `dev`          | Run app in development mode.                     |
| `build`        | Build Next.js app.                               |
| `start`        | Start the built version.                         |
| `lint`         | Check code with ESLint (fails on any warning).   |
| `lint:fix`     | Fix lint issues automatically.                   |
| `format`       | Format all files with Prettier.                  |
| `format:check` | Check that all files are formatted (used in CI). |
| `typecheck`    | Check TypeScript types.                          |
| `test`         | Run tests.                                       |
| `test:watch`   | Run tests and rerun them when files change.      |
| `db:up`        | Start PostgreSQL container.                      |
| `db:down`      | Stop the container (data is kept).               |
| `db:generate`  | Create a migration from schema changes.          |
| `db:migrate`   | Apply pending migrations.                        |
| `db:studio`    | Open Drizzle Studio to browse the database.      |

## Project structure

- `src/app`: Application pages and components.
- `src/styles`: Sass styling.
- `src/db`: Database schemas and connection.
- `src/lib`: Auth, session helper, database queries and validation schemas.
- `drizzle/`: Database migrations.
- `docs/`: Design docs (data model).

## Technical decisions

- Design tokens as CSS custom properties: dark mode only redefines values, with a possibility to implement individual shop theme customizations for users.
- Mobile-first styles: base styles target small screens first; breakpoint mixins add styles for wider screens.
- Accessible colors: every text and background pair meets WCAG AA contrast (4.5:1) in light and dark mode.
- Sass variables only for breakpoints, because `var()` does not work in media queries.
- Prettier with default settings, so the code style matches what most teams use and needs no configuration.
- CI runs the fastest check first, `npm ci` installs only `package-lock.json` dependencies, read only permissions for the workflow for security.
- LF line endings enforced by `.gitattributes`.
- Database design and decisions: see [docs/data-model.md](docs/data-model.md)
- Environment variables are validated with Zod at startup, so a missing or invalid variable fails immediately with a clear error.
- User's plan can't be set during sign-up (`input: false`), so it can only be changed by the server.
- Pages check the session on the server, so a logged out user is redirected before anything is rendered.
- The free plan shop limit is enforced on the server in a transaction that locks the user row (`SELECT ... FOR UPDATE`), so two parallel requests can't create more shops than allowed.
- Duplicate slugs are caught by the unique index (`ON CONFLICT DO NOTHING`), not by checking first, so there is no race between the check and the insert.
- Deleting and updating check ownership in the same query, so users can only change their own shops and products.
- Server actions take the user from the session, never from user input.
- The public shop page selects only public columns, and `React.cache` shares one query between the metadata and the page.
- Prices are stored as whole cents and parsed from text without floating point math.
- Product files are uploaded to a private Blob store (max 4 MB because of the Vercel request size limit; larger files would be uploaded directly from the browser).
- Products are archived instead of deleted, because orders reference them.
- Download links use a random token and only its SHA-256 hash is stored. A link expires after 7 days and works 5 times, checked and counted in one `UPDATE` so parallel clicks can't go over the limit.
- Files are sent as attachments with `nosniff`, so an uploaded file is never rendered on the site.
- Shops with orders can't be deleted, because orders keep a reference to the product.

## Roadmap

- Product images and a page for each product
- Stripe Connect, so payments go directly to sellers
- Resending a download link if the email fails
- Direct browser uploads for files over 4 MB
- Edit shop and product details
- Premium subdomains and custom domains

## License

MIT, see [LICENSE](LICENSE)
