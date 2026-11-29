import { formatPrice } from "./format";

describe("formatPrice", () => {
  it("formats cents as euros", () => {
    expect(formatPrice(999, "eur")).toBe("€9.99");
  });
});
