# One Click Shop

One Click Shop lets anyone create an online shop and sell digital products. Payments go directly to the seller, and the platform takes no commission.

This is a portfolio project and is still in development.

![CI](https://github.com/IgnasRazanskas/oneclickshop/actions/workflows/ci.yml/badge.svg)

## Demo

Live demo: coming soon.

## Screenshots

Coming soon.

## Features

- [ ] Accounts
- [ ] Shops
- [ ] Digital products
- [ ] Stripe checkout
- [ ] Secure download links
- [ ] Premium subdomains

## Tech stack

- SCSS modules: scoped styles and full control over CSS.
- Jest + React Testing Library: test and check behavior the way users experience.
- Next.js (App Router): server-side rendering makes public shop pages fast and indexable by search engines, and routing and server code live in one project.
- TypeScript: catches type errors before the code runs, and makes refactoring safer.
- React: component based UI and biggest selection of libraries.
- ESLint and Prettier: keep the code consistent and catch problems early.
- GitHub Actions: runs all checks on every push and pull request, so problems are caught before they are merged.
- PostgreSQL (in docker): relational database, docker gives everyone the same version with one command.
- Drizzle ORM: type safe queries, migrations as SQL files
- ZOD: validating environemnt variable at startup

## Getting started

Requires Node 24 (see `.nvmrc`) and Docker Desktop.

1. `git clone https://github.com/IgnasRazanskas/oneclickshop`
2. `cd oneclickshop`
3. `npm ci`
4. Copy the environment file: `cp .env.example .env.local`
5. `npm run db:up`
6. `npm run dev`
7. Open [http://localhost:3000](http://localhost:3000)

## Scripts

| Script         | Description                                      |
| -------------- | ------------------------------------------------ |
| `dev`          | Run app in development mode.                     |
| `build`        | Build Next.js app.                               |
| `start`        | Start the built version.                         |
| `lint`         | Check code with ESLint (fails on any warning).   |
| `lint:fix`     | Fix found lint issue.                            |
| `format`       | Run formatting through project.                  |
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

## Technical decisions

- Design tokens as CSS custom properties: dark mode only redefines values, with a possibility to implement individual shop theme customizations for users.
- Mobile-first styles: base styles target small screens first; breakpoint mixins add styles for wider screens.
- Accessible colors: every text and background pair meets WCAG AA contrast (4.5:1) in light and dark mode.
- Sass variables only for breakpoints, because `var()` does not work in media queries.
- Prettier with default settings, so the code style matches what most teams use and needs no configuration.
- CI runs the fastest check first, `npm ci` installs only `package-lock.json` dependencies, read only permissions for the workflow for security.
- LF line endings enforced by `.gitattributes`.
- Database design and decisions: see `docs/data-model.md.`
  -Environment variables are validated with Zod at startup, so a missing or invalid variable fails immediately with a clear error.

## Roadmap

- Premium subdomains
- Stripe Connect
- Custom domains
- Caching public shop pages

## License

MIT, see [LICENSE](LICENSE)
