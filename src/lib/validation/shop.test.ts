import { shopSchema } from "./shop";

const valid = { name: "My shop", slug: "my-shop" };

describe("shopSchema", () => {
  it.each([
    "sh",
    "My-Shop",
    "my shop",
    "-shop",
    "shop-",
    "my--shop",
    "admin",
    "epiclongsuperlongshopnametocheckificantmakelongone",
  ])("rejects slug %p", (slug) => {
    expect(shopSchema.safeParse({ ...valid, slug }).success).toBe(false);
  });

  it.each(["my-shop", "shop123"])("accepts slug %p", (slug) => {
    expect(shopSchema.safeParse({ ...valid, slug }).success).toBe(true);
  });

  it.each(["test", "tat"])("accepts name %p", (name) => {
    expect(shopSchema.safeParse({ ...valid, name }).success).toBe(true);
  });

  it.each([
    " ",
    "superlongepiclongshopnamefortestingifitdeclineslongone1234456",
  ])("declines name %p", (name) => {
    expect(shopSchema.safeParse({ ...valid, name }).success).toBe(false);
  });
});
