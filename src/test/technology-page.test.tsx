import { readFileSync } from "node:fs";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TechnologyPage } from "@/components/content-pages";
import { officialProducts } from "@/lib/products";

async function renderTechnologyPage() {
  const root = createRootRoute({ component: Outlet });
  const technology = createRoute({
    getParentRoute: () => root,
    path: "/technology",
    component: TechnologyPage,
  });
  const products = createRoute({
    getParentRoute: () => root,
    path: "/products",
    component: () => <p>Products destination</p>,
  });
  const contact = createRoute({
    getParentRoute: () => root,
    path: "/contact",
    component: () => <p>Contact destination</p>,
  });
  const router = createRouter({
    routeTree: root.addChildren([technology, products, contact]),
    history: createMemoryHistory({ initialEntries: ["/technology"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

describe("SULTANIX Technology page", () => {
  it("explains the parent-company role and separates approach from division structure", async () => {
    await renderTechnologyPage();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Technology with purpose\. Built to evolve\./,
      }),
    ).toBeVisible();
    const approach = screen.getByRole("region", {
      name: /Start with purpose\. Build for what matters\./,
    });
    const divisions = screen.getByRole("region", {
      name: /Four operating divisions\. One connected company\./,
    });
    expect(within(approach).getAllByRole("article")).toHaveLength(5);
    expect(within(divisions).getAllByRole("article")).toHaveLength(4);
    expect(within(approach).getByText(/These are principles and areas of focus/i)).toBeVisible();
    expect(within(divisions).getByText(/organises its technology focus/i)).toBeVisible();
  });

  it("uses exactly the four official operating division names", async () => {
    await renderTechnologyPage();
    const divisions = screen.getByRole("region", { name: /Four operating divisions/i });
    for (const name of [
      "Software Products",
      "Digital Solutions",
      "AI & Automation",
      "Cybersecurity",
    ]) {
      expect(within(divisions).getByRole("heading", { name })).toBeVisible();
    }
    expect(within(divisions).getAllByRole("heading", { level: 3 })).toHaveLength(4);
  });

  it("shows only official products and reuses their approved descriptions and statuses", async () => {
    await renderTechnologyPage();
    const products = screen.getByRole("region", { name: /Six products taking shape/i });
    expect(
      within(products).getAllByRole("link", { name: /More information on the Products page/ }),
    ).toHaveLength(6);
    for (const product of officialProducts) {
      const card = within(products).getByRole("link", {
        name: new RegExp(`${product.name}, ${product.status}`),
      });
      expect(card).toHaveAttribute("href", "/products");
      expect(within(card).getByText(product.description)).toBeVisible();
    }
    expect(within(products).getAllByText("Planned")).toHaveLength(5);
    expect(within(products).getAllByText("Foundation Preview")).toHaveLength(1);
    expect(
      within(products).getByText(/does not provide live AI or production services/i),
    ).toBeVisible();
  });

  it("frames responsible technology as principles and provides both closing links", async () => {
    await renderTechnologyPage();
    const responsible = screen.getByRole("region", { name: /Technology should earn trust/i });
    for (const principle of [
      "Security-conscious development",
      "Privacy and responsible data handling",
      "Responsible AI",
      "Reliability and maintainability",
      "Accessibility and usability",
    ]) {
      expect(within(responsible).getByRole("heading", { name: principle })).toBeVisible();
    }
    expect(within(responsible).getByText(/not certifications, audited results/i)).toBeVisible();
    const closing = screen.getByRole("region", { name: /Explore what we’re building toward/i });
    expect(within(closing).getByRole("link", { name: "Explore our products" })).toHaveAttribute(
      "href",
      "/products",
    );
    expect(within(closing).getByRole("link", { name: "Contact SULTANIX" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("uses desktop, tablet and mobile grid rules for the page cards", () => {
    const stylesheet = readFileSync("src/styles.css", "utf8");
    expect(stylesheet).toMatch(
      /\.technology-products-grid\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(3,/,
    );
    expect(stylesheet).toMatch(
      /@media\s*\(max-width:\s*1050px\)[\s\S]*?\.technology-products-grid\s*\{\s*grid-template-columns:\s*repeat\(2,/,
    );
    expect(stylesheet).toMatch(
      /@media\s*\(max-width:\s*760px\)[\s\S]*?\.technology-products-grid,[\s\S]*?grid-template-columns:\s*1fr/,
    );
  });
});
