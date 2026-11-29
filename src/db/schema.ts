import * as t from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

const { pgTable } = t;

export const planEnum = t.pgEnum("plan", ["free", "premium"]);
export const productStatusEnum = t.pgEnum("product_status", [
  "draft",
  "published",
  "archived",
]);
export const orderStatusEnum = t.pgEnum("order_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
]);

export const user = pgTable("user", {
  id: t.text().primaryKey(),
  name: t.text().notNull(),
  email: t.text().notNull().unique(),
  emailVerified: t.boolean().notNull().default(false),
  image: t.text(),
  plan: planEnum().notNull().default("free"),
  createdAt: t.timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: t
    .timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const session = pgTable(
  "session",
  {
    id: t.text().primaryKey(),
    userId: t
      .text()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    token: t.text().notNull().unique(),
    expiresAt: t.timestamp({ withTimezone: true }).notNull(),
    ipAddress: t.text(),
    userAgent: t.text(),
    createdAt: t.timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: t
      .timestamp({ withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [t.index("session_user_id_idx").on(table.userId)],
);

export const account = pgTable(
  "account",
  {
    id: t.text().primaryKey(),
    userId: t
      .text()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accountId: t.text().notNull(),
    providerId: t.text().notNull(),
    accessToken: t.text(),
    refreshToken: t.text(),
    accessTokenExpiresAt: t.timestamp({
      withTimezone: true,
    }),
    refreshTokenExpiresAt: t.timestamp({
      withTimezone: true,
    }),
    scope: t.text(),
    idToken: t.text(),
    password: t.text(),
    createdAt: t.timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: t
      .timestamp({ withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [t.index("account_user_id_idx").on(table.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: t.text().primaryKey(),
    identifier: t.text().notNull(),
    value: t.text().notNull(),
    expiresAt: t.timestamp({ withTimezone: true }).notNull(),
    createdAt: t.timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: t
      .timestamp({ withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [t.index("verification_identifier_idx").on(table.identifier)],
);

export const shop = pgTable(
  "shop",
  {
    id: t
      .uuid()
      .primaryKey()
      .default(sql`uuidv7()`),
    ownerId: t
      .text()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    name: t.text().notNull(),
    description: t.text(),
    accentColor: t.text(),
    slug: t.text().notNull().unique(),
    createdAt: t.timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: t
      .timestamp({ withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [t.index("shop_owner_id_idx").on(table.ownerId)],
);

export const product = pgTable(
  "product",
  {
    id: t
      .uuid()
      .primaryKey()
      .default(sql`uuidv7()`),
    shopId: t
      .uuid()
      .notNull()
      .references(() => shop.id, { onDelete: "cascade" }),
    name: t.text().notNull(),
    description: t.text(),
    priceCents: t.integer().notNull(),
    currency: t.text().notNull().default("eur"),
    status: productStatusEnum().notNull().default("draft"),
    fileKey: t.text(),
    fileType: t.text(),
    fileName: t.text(),
    fileSize: t.integer(),
    createdAt: t.timestamp({ withTimezone: true }).notNull().defaultNow(),
    updatedAt: t
      .timestamp({ withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    t.index("product_shop_id_idx").on(table.shopId),
    t.check("product_price_cents_check", sql`${table.priceCents} >= 0`),
  ],
);

export const order = pgTable("order", {
  id: t
    .uuid()
    .primaryKey()
    .default(sql`uuidv7()`),
  productId: t
    .uuid()
    .notNull()
    .references(() => product.id, { onDelete: "restrict" }),
  buyerEmail: t.text().notNull(),
  amountCents: t.integer().notNull(),
  currency: t.text().notNull(),
  status: orderStatusEnum().notNull().default("pending"),
  stripeSessionId: t.text().notNull().unique("order_stripe_session_id_unique"),
  paidAt: t.timestamp({ withTimezone: true }),
  downloadTokenHash: t.text().unique("order_download_token_hash_unique"),
  downloadExpiresAt: t.timestamp({ withTimezone: true }),
  downloadCount: t.integer().notNull().default(0),
  createdAt: t.timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: t
    .timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});
