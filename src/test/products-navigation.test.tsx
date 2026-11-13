import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { allProducts, PRODUCT_STATUS_LABEL, productCategories } from "@/lib/products";
import { routeTree } from "@/routeTree.gen";

// jsdom has no layout/scrolling API. Real fragment scrolling is checked in browser QA.
const originalScrollIntoView = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView");
beforeAll(() => {
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
});
afterAll(() => {
  if (originalScrollIntoView) {
    Object.defineProperty(Element.prototype, "scrollIntoView", originalScrollIntoView);
  } else {
    Reflect.deleteProperty(Element.prototype, "scrollIntoView");
  }
});

async function renderPage(initialRoute: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [initialRoute] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}

describe("Products directory navigation", () => {
  it("derives four category shortcuts and their counts from the complete catalog", async () => {
    await renderPage("/products");

    const shortcuts = within(screen.getByRole("navigation", { name: "Product categories" }));
    const links = shortcuts.getAllByRole("link");
    expect(links).toHaveLength(productCategories.length);
    expect(links.every((link) => !link.hasAttribute("aria-current"))).toBe(true);
    expect(productCategories.map((category) => category.products.length)).toEqual([5, 3, 2, 5]);

    productCategories.forEach((category, index) => {
      expect(links[index]).toHaveTextContent(category.name);
      expect(links[index]).toHaveTextContent(`${category.products.length} products`);
      const target = screen.getByRole("heading", { name: category.name });
      expect(links[index]).toHaveAttribute("href", `/products#${target.id}`);
      expect(target).toHaveAttribute("tabindex", "-1");
    });
  });

  it("keeps all fifteen readable cards visible after jumping to a category", async () => {
    const router = await renderPage("/products");
    const shortcuts = within(screen.getByRole("navigation", { name: "Product categories" }));
    const education = shortcuts.getByRole("link", { name: "Education & Knowledge 2 products" });
    fireEvent.click(education);

    const target = screen.getByRole("heading", { name: "Education & Knowledge" });
    await waitFor(() => expect(router.state.location.hash).toBe(target.id));
    await waitFor(() => expect(target).toHaveFocus());
    expect(education).toHaveAttribute("aria-current", "page");
    expect(shortcuts.getAllByRole("link", { current: "page" })).toHaveLength(1);

    for (const product of allProducts) {
      const card = screen.getByRole("link", { name: product.name });
      expect(card).toBeVisible();
      expect(card).toHaveAttribute("href", `/products/${product.slug}`);
      expect(within(card).getByRole("heading", { name: product.name, level: 3 })).toBeVisible();
      expect(within(card).getByText(product.description)).toBeVisible();
      expect(within(card).getByText(PRODUCT_STATUS_LABEL)).toBeVisible();
      expect(within(card).getByText("View product overview")).toBeVisible();
    }
  });

  it("supports a direct category fragment without hiding the other categories", async () => {
    await renderPage("/products#category-digital-ventures");

    const target = screen.getByRole("heading", { name: "Digital Ventures" });
    await waitFor(() => expect(target).toHaveFocus());
    expect(
      within(screen.getByRole("main")).getAllByRole("link", { name: /^SULTANIX / }),
    ).toHaveLength(allProducts.length);
    for (const category of productCategories) {
      expect(screen.getByRole("region", { name: category.name })).toBeVisible();
    }
  });
});

describe("Product detail navigation", () => {
  it.each(allProducts)(
    "keeps $name in its existing category with honest information",
    async (product) => {
      await renderPage(`/products/${product.slug}`);

      const breadcrumbNavigation = screen.getByRole("navigation", { name: "Breadcrumb" });
      const breadcrumbs = within(breadcrumbNavigation);
      expect(breadcrumbNavigation.querySelectorAll("[aria-current]")).toHaveLength(1);
      expect(breadcrumbs.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
      expect(breadcrumbs.getByRole("link", { name: "Products" })).toHaveAttribute(
        "href",
        "/products",
      );
      expect(breadcrumbs.getByText(product.name, { exact: true })).toHaveAttribute(
        "aria-current",
        "page",
      );
      const categoryLink = breadcrumbs.getByRole("link", { name: product.category });
      const returnLink = screen.getByRole("link", {
        name: `Return to ${product.category}`,
      });
      expect(returnLink).toHaveAttribute("href", categoryLink.getAttribute("href"));
      expect(returnLink.getAttribute("href")).toMatch(/^\/products#category-/);
      expect(screen.getByRole("heading", { name: product.name, level: 1 })).toBeVisible();
      expect(screen.getAllByText(product.description)).toHaveLength(1);
      expect(screen.getAllByText(PRODUCT_STATUS_LABEL)).toHaveLength(1);
      expect(
        screen.getByText(
          "Official product information and a verified destination are awaiting confirmation.",
        ),
      ).toBeVisible();
      expect(document.querySelector(`[data-product-icon="${product.icon}"] svg`)).toHaveAttribute(
        "aria-hidden",
        "true",
      );

      const related = within(screen.getByRole("region", { name: `More in ${product.category}` }));
      const expected = allProducts.filter(
        (other) => other.category === product.category && other.slug !== product.slug,
      );
      const relatedLinks = related
        .getAllByRole("link")
        .filter((link) => link.classList.contains("products-related-card"));
      expect(relatedLinks.map((link) => link.getAttribute("href"))).toEqual(
        expected.map((other) => `/products/${other.slug}`),
      );
      for (const other of expected) {
        expect(related.getByRole("link", { name: other.name })).toBeVisible();
      }
      expect(related.queryByRole("link", { name: product.name })).not.toBeInTheDocument();
    },
  );

  it("returns from a product directly to its category heading", async () => {
    const router = await renderPage("/products/library");
    fireEvent.click(screen.getByRole("link", { name: "Return to Education & Knowledge" }));

    const target = await screen.findByRole("heading", { name: "Education & Knowledge" });
    await waitFor(() => expect(router.state.location.pathname).toBe("/products"));
    await waitFor(() => expect(target).toHaveFocus());
    expect(screen.getByRole("link", { name: "SULTANIX Library" })).toBeVisible();
  });
});
