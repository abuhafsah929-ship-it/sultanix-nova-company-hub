import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePortfolio } from "@/components/home-portfolio";
import { allProducts, productCategories, PRODUCT_STATUS_LABEL } from "@/lib/products";

async function renderPortfolio() {
  const root = createRootRoute({ component: Outlet });
  const index = createRoute({ getParentRoute: () => root, path: "/", component: HomePortfolio });
  const detail = createRoute({
    getParentRoute: () => root,
    path: "/products/$slug",
    component: () => <p>Product destination</p>,
  });
  const products = createRoute({
    getParentRoute: () => root,
    path: "/products",
    component: () => <p>All products</p>,
  });
  const router = createRouter({
    routeTree: root.addChildren([index, detail, products]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

describe("Homepage product portfolio", () => {
  it("starts with the real AI and technology catalog and the approved status wording", async () => {
    await renderPortfolio();
    expect(screen.getByRole("tab", { name: "AI & Technology" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const panel = within(screen.getByRole("tabpanel"));
    expect(panel.getAllByRole("link")).toHaveLength(productCategories[0].products.length);
    expect(panel.getAllByText(PRODUCT_STATUS_LABEL)).toHaveLength(
      productCategories[0].products.length,
    );
    for (const product of productCategories[0].products) {
      expect(panel.getByText(product.name)).toBeVisible();
      expect(panel.getByRole("link", { name: new RegExp(product.name) })).toHaveAttribute(
        "href",
        `/products/${product.slug}`,
      );
    }
  });

  it("switches categories without changing product facts or exposing inactive panels", async () => {
    await renderPortfolio();
    fireEvent.click(screen.getByRole("tab", { name: "Education & Knowledge" }));
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    const panel = within(screen.getByRole("tabpanel"));
    expect(panel.getAllByRole("link")).toHaveLength(2);
    expect(panel.getByText("SULTANIX Learning")).toBeVisible();
    expect(panel.getByText("SULTANIX Library")).toBeVisible();
    expect(panel.queryByText("SULTANIX AI Studio")).not.toBeInTheDocument();
    expect(panel.getAllByText(PRODUCT_STATUS_LABEL)).toHaveLength(2);
  });

  it("keeps every catalog product reachable through its existing detail route", async () => {
    await renderPortfolio();
    const reached = new Set<string>();
    for (const category of productCategories) {
      fireEvent.click(screen.getByRole("tab", { name: category.name }));
      const panel = within(screen.getByRole("tabpanel"));
      for (const product of category.products) {
        expect(panel.getByRole("link", { name: new RegExp(product.name) })).toHaveAttribute(
          "href",
          `/products/${product.slug}`,
        );
        expect(panel.getByText(product.name)).toBeVisible();
        reached.add(product.slug);
      }
      expect(panel.getAllByText(category.products[0].description)).toHaveLength(
        category.products.length,
      );
    }
    expect([...reached].sort()).toEqual(allProducts.map((product) => product.slug).sort());
  });

  it("supports wrapping arrow-key navigation and moves keyboard focus with selection", async () => {
    await renderPortfolio();
    const first = screen.getByRole("tab", { name: "AI & Technology" });
    const last = screen.getByRole("tab", { name: "Digital Ventures" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowLeft" });
    expect(last).toHaveFocus();
    expect(last).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(last, { key: "ArrowRight" });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute("aria-selected", "true");
  });

  it("supports Home and End keys with a single tab stop", async () => {
    await renderPortfolio();
    const tabs = screen.getAllByRole("tab");
    fireEvent.keyDown(tabs[0], { key: "End" });
    expect(tabs.at(-1)).toHaveFocus();
    expect(tabs.at(-1)).toHaveAttribute("tabindex", "0");
    expect(tabs.filter((tab) => tab.getAttribute("tabindex") === "0")).toHaveLength(1);
    fireEvent.keyDown(tabs.at(-1)!, { key: "Home" });
    expect(tabs[0]).toHaveFocus();
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });

  it("connects every tab to a uniquely labelled panel", async () => {
    await renderPortfolio();
    const targets = screen.getAllByRole("tab").map((tab) => {
      const id = tab.getAttribute("aria-controls")!;
      const panel = document.getElementById(id);
      expect(panel).toHaveAttribute("role", "tabpanel");
      expect(panel).toHaveAttribute("aria-labelledby", tab.id);
      return id;
    });
    expect(new Set(targets).size).toBe(productCategories.length);
  });
});
