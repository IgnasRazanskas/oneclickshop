import { productSchema, toCents } from "./product";

describe("toCents", () => {
  it.each([
    ["9", 900],
    ["9.9", 990],
    ["9.99", 999],
    ["9,99", 999],
    ["0.50", 50],
  ])("converts %p to %p cents", (price, cents) => {
    expect(toCents(price)).toBe(cents);
  });
});

describe("productSchema", () => {
  const valid = { name: "Ebook", price: "9.99" };

  it("accepts a valid product and converts the price to cents", () => {
    const result = productSchema.safeParse(valid);

    expect(result.success).toBe(true);
    expect(result.data?.price).toBe(999);
  });

  it.each(["", "abc", "9.999", "-1", "1e3"])("rejects price %p", (price) => {
    expect(productSchema.safeParse({ ...valid, price }).success).toBe(false);
  });

  it("rejects prices below the Stripe minimum", () => {
    expect(productSchema.safeParse({ ...valid, price: "0.49" }).success).toBe(
      false,
    );
  });

  it("rejects an empty name", () => {
    expect(productSchema.safeParse({ ...valid, name: "  " }).success).toBe(
      false,
    );
  });
});
