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
import { InnovationPage } from "@/components/content-pages";
import { officialProducts } from "@/lib/products";

async function renderInnovationPage() {
  const root = createRootRoute({ component: Outlet });
  const innovation = createRoute({
    getParentRoute: () => root,
    path: "/innovation",
    component: InnovationPage,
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
    routeTree: root.addChildren([innovation, products, contact]),
    history: createMemoryHistory({ initialEntries: ["/innovation"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

describe("SULTANIX Innovation page", () => {
  it("presents six sections and separates innovation direction from current availability", async () => {
    await renderInnovationPage();
    expect(screen.getByRole("heading", { level: 1, name: /Ideas with purpose/i })).toBeVisible();
    expect(screen.getByRole("region", { name: /Innovation is a direction/i })).toBeVisible();
    expect(
      screen.getByRole("region", { name: /Innovation across four operating divisions/i }),
    ).toBeVisible();
    expect(screen.getByRole("region", { name: "Six official product brands" })).toBeVisible();
    expect(screen.getByRole("region", { name: /Building toward a wider horizon/i })).toBeVisible();
    expect(screen.getByRole("region", { name: /Explore what’s possible/i })).toBeVisible();
    expect(
      screen.queryByText(/The future belongs to those who keep building toward it/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("SULTANIX TECHNOLOGIES LTD", { exact: true }),
    ).not.toBeInTheDocument();
  });

  it("uses exactly the four official operating division names", async () => {
    await renderInnovationPage();
    const divisions = screen.getByRole("region", {
      name: /Innovation across four operating divisions/i,
    });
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

  it("shows only official products using their approved data and statuses", async () => {
    await renderInnovationPage();
    const products = screen.getByRole("region", { name: "Six official product brands" });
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
      within(products).getByText(
        /current foundation preview is limited and does not provide live AI or production services/i,
      ),
    ).toBeVisible();
    for (const legacyName of ["SULTANIX Chef AI", "SULTANIX Automation", "SULTANIX Learning"]) {
      expect(within(products).queryByText(legacyName)).not.toBeInTheDocument();
    }
  });

  it("states international direction as an ambition and links to Products and Contact", async () => {
    await renderInnovationPage();
    const future = screen.getByRole("region", { name: /Building toward a wider horizon/i });
    expect(
      within(future).getByText(
        /Our ambition is to build an internationally recognised technology company/i,
      ),
    ).toBeVisible();
    expect(
      within(future).getByText(/not a claim that SULTANIX currently operates internationally/i),
    ).toBeVisible();
    const closing = screen.getByRole("region", { name: /Explore what’s possible/i });
    expect(within(closing).getByRole("link", { name: "Explore our products" })).toHaveAttribute(
      "href",
      "/products",
    );
    expect(within(closing).getByRole("link", { name: "Contact SULTANIX" })).toHaveAttribute(
      "href",
      "/contact",
    );
  });

  it("provides desktop, tablet and mobile product-grid rules", () => {
    const stylesheet = readFileSync("src/styles.css", "utf8");
    expect(stylesheet).toMatch(
      /\.innovation-products-grid\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(3,/,
    );
    expect(stylesheet).toMatch(
      /@media\s*\(max-width:\s*1050px\)[\s\S]*?\.innovation-products-grid\s*\{\s*grid-template-columns:\s*repeat\(2,/,
    );
    expect(stylesheet).toMatch(
      /@media\s*\(max-width:\s*760px\)[\s\S]*?\.innovation-products-grid\s*\{\s*grid-template-columns:\s*1fr/,
    );
  });
});
