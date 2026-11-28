import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const stylesheet = readFileSync("src/styles/products.css", "utf8");

describe("Official Products catalogue responsive layout", () => {
  it("uses three columns at desktop widths", () => {
    expect(stylesheet).toMatch(
      /\.products-page \.products-grid,[\s\S]*?grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/,
    );
  });

  it("switches to two columns at tablet widths", () => {
    expect(stylesheet).toMatch(
      /@media\s*\(max-width:\s*1100px\)[\s\S]*?\.products-catalog-page \.products-official-grid\s*\{\s*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/,
    );
  });

  it("switches to a single column on mobile", () => {
    expect(stylesheet).toMatch(
      /@media\s*\(max-width:\s*640px\)[\s\S]*?\.products-catalog-page \.products-official-grid\s*\{\s*grid-template-columns:\s*1fr/,
    );
  });
});
