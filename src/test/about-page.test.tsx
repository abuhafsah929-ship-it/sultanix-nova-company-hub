import { readFileSync } from "node:fs";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { officialProducts } from "@/lib/products";
import { routeTree } from "@/routeTree.gen";

async function renderAboutPage() {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: ["/about"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

describe("SULTANIX About page", () => {
  it("presents the approved headline and seven sections in order", async () => {
    await renderAboutPage();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Technology with purpose. Possibility without borders.",
      }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "One parent company. Focused technology brands." }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", {
        name: "To build an internationally recognised technology company.",
      }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Turn meaningful needs into useful technology." }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Four areas of focus. One connected company." }),
    ).toBeVisible();
    expect(screen.getByRole("heading", { name: "Six products taking shape." })).toBeVisible();
    expect(screen.getByRole("heading", { name: "How we want to build." })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Building toward a wider horizon." })).toBeVisible();
    expect(screen.getAllByRole("region")).toHaveLength(7);
  });

  it("explains the four divisions and preserves the five guiding principles", async () => {
    await renderAboutPage();

    const divisions = screen.getByRole("region", { name: /four areas of focus/i });
    for (const name of [
      "Software Products",
      "Digital Solutions",
      "AI & Automation",
      "Cybersecurity",
    ]) {
      expect(within(divisions).getByRole("heading", { name })).toBeVisible();
    }

    const values = screen.getByRole("region", { name: "How we want to build." });
    for (const name of [
      "Useful by design",
      "People at the centre",
      "Responsibility matters",
      "Curiosity with direction",
      "Built to evolve",
    ]) {
      expect(within(values).getByRole("heading", { name })).toBeVisible();
    }
  });

  it("shows the six official products, honest statuses, preview disclosure and Products link", async () => {
    await renderAboutPage();

    const section = screen.getByRole("region", { name: "Six products taking shape." });
    const cards = within(section).getAllByRole("article");
    expect(cards).toHaveLength(officialProducts.length);
    for (const product of officialProducts) {
      const card = within(section).getByRole("article", { name: product.name });
      expect(card).toHaveTextContent(product.status);
    }
    expect(within(section).getAllByText("Planned")).toHaveLength(5);
    expect(within(section).getByText("Foundation Preview")).toBeVisible();
    expect(
      within(section).getByText(/does not provide live AI or production services/i),
    ).toBeVisible();
    expect(
      within(section).getByRole("link", { name: "Explore the official Products page" }),
    ).toHaveAttribute("href", "/products");
  });

  it("uses three, two and one product columns at desktop, tablet and mobile breakpoints", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toMatch(
      /\.about-product-grid\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/,
    );
    expect(css).toMatch(
      /@media\s*\(max-width:\s*1050px\)[\s\S]*?\.about-product-grid\s*\{\s*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/,
    );
    expect(css).toMatch(
      /@media\s*\(max-width:\s*760px\)[\s\S]*?\.about-division-grid,\s*\.about-product-grid,\s*\.about-values-grid\s*\{\s*grid-template-columns:\s*1fr/,
    );
  });
});
