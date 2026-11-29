import { z } from "zod";

const PRICE_PATTERN = /^\d{1,5}([.,]\d{1,2})?$/;

export const MAX_FILE_SIZE = 4 * 1024 * 1024;

export function toCents(price: string) {
  const [whole, fraction = ""] = price.split(/[.,]/);
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(80, "Product name is too long (max 80 characters)"),
  description: z
    .string()
    .trim()
    .max(1000, "Description is too long (max 1000 characters)")
    .optional(),
  price: z
    .string()
    .trim()
    .regex(PRICE_PATTERN, "Enter a price like 9.99")
    .transform(toCents)
    .refine((cents) => cents >= 50, "The minimum price is 0.50"),
});
