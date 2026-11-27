import { z } from "zod";

const RESERVED_SLUGS: string[] = [
  "admin",
  "api",
  "app",
  "www",
  "dashboard",
  "new",
  "settings",
  "mail",
];

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const FREE_SHOP_LIMIT = 3;

export const shopSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(60, "Shop name is too long (max 60 characters)"),
  description: z
    .string()
    .trim()
    .max(500, "Description is too long (max 500 characters)")
    .optional(),
  slug: z
    .string()
    .min(3, "Slug is too short (min 3 characters)")
    .max(40, "Slug is too long (max 40 characters)")
    .regex(SLUG_PATTERN, "Use lowercase letters, numbers and hyphens")
    .refine((value) => !RESERVED_SLUGS.includes(value), "This URL is reserved"),
});

export type ShopInput = z.infer<typeof shopSchema>;
