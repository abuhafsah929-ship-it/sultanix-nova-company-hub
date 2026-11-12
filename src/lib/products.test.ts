import { describe, expect, it } from "vitest";
import { allProducts, productCategories } from "@/lib/products";

describe("SULTANIX product portfolio", () => {
  it("contains the fifteen products provided for the company website", () => {
    expect(allProducts.map((product) => product.name)).toEqual([
      "SULTANIX AI Studio",
      "SULTANIX Chef AI",
      "SULTANIX Automation",
      "SULTANIX Connect",
      "SULTANIX AI Solutions",
      "SULTANIX Business",
      "SULTANIX Services",
      "SULTANIX Market",
      "SULTANIX Learning",
      "SULTANIX Library",
      "SULTANIX Jobs",
      "SULTANIX Agro",
      "SULTANIX Properties",
      "SULTANIX Mobility",
      "SULTANIX Events",
    ]);
  });

  it("gives every product a unique page destination", () => {
    expect(new Set(allProducts.map((product) => `/products/${product.slug}`)).size).toBe(15);
  });

  it("groups products under the four requested portfolio categories", () => {
    expect(productCategories.map((category) => category.name)).toEqual([
      "AI & Technology",
      "Business & Digital Solutions",
      "Education & Knowledge",
      "Digital Ventures",
    ]);
  });
});