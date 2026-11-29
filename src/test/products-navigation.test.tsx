import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { allProducts, officialProducts, PRODUCT_STATUS_LABEL } from "@/lib/products";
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

describe("Official Products catalogue", () => {
  it("shows only the six approved product brands with their approved descriptions and statuses", async () => {
    await renderPage("/products");

    expect(screen.getAllByRole("article")).toHaveLength(6);
    for (const product of officialProducts) {
      const card = screen.getByRole("article", { name: product.name });
      expect(within(card).getByRole("heading", { name: product.name, level: 3 })).toBeVisible();
      expect(within(card).getByText(product.description)).toBeVisible();
      expect(within(card).getByText(product.status)).toBeVisible();
    }
    expect(screen.getByText(/planned capabilities are not a statement/i)).toBeVisible();
    expect(screen.queryByText("SULTANIX Chef AI")).not.toBeInTheDocument();
    expect(screen.queryByText("SULTANIX Services")).not.toBeInTheDocument();
  });

  it("does not link planned products to unfinished detail pages", async () => {
    await renderPage("/products");

    for (const product of officialProducts.filter((item) => item.slug !== "ai-studio")) {
      const card = screen.getByRole("article", { name: product.name });
      expect(within(card).getByText("Details coming soon")).toBeVisible();
      expect(within(card).queryByRole("link")).not.toBeInTheDocument();
    }
  });

  it("links AI Studio only to its existing, explicitly labelled foundation preview", async () => {
    await renderPage("/products");
    const card = screen.getByRole("article", { name: "SULTANIX AI Studio" });
    expect(within(card).getByText("Foundation Preview")).toBeVisible();
    expect(within(card).getByRole("link", { name: "Open foundation preview" })).toHaveAttribute(
      "href",
      "/apps/ai-studio?lang=en",
    );
  });
});

describe("Product detail navigation", () => {
  it.each(allProducts)(
    "keeps $name in its existing category with honest information",
    async (product) => {
      await renderPage(`/products/${product.slug}`);

      const legacyNotice = screen.getByRole("complementary", { name: "Legacy product notice" });
      const noticeText = legacyNotice.querySelector("p")?.textContent?.replace(/\s+/g, " ").trim();
      const isOfficialProduct = officialProducts.some((official) => official.slug === product.slug);
      if (isOfficialProduct) {
        expect(noticeText).toBe(
          "This is a legacy product detail page. See the official Products page for current catalogue information.",
        );
        expect(noticeText).not.toContain(
          "is not part of SULTANIX’s current official six-product catalogue",
        );
      } else {
        expect(noticeText).toBe(
          `This is a legacy product page. ${product.name} is not part of SULTANIX’s current official six-product catalogue. View the official catalogue on our Products page.`,
        );
      }
      expect(within(legacyNotice).getByRole("link", { name: "Products page" })).toHaveAttribute(
        "href",
        "/products",
      );

      const breadcrumbNavigation = screen.getByRole("navigation", { name: "Breadcrumb" });
      expect(breadcrumbNavigation.nextElementSibling).toBe(legacyNotice);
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
      expect(returnLink).toHaveAttribute("href", "/products");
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

  it("returns from a legacy product detail page to the official catalogue", async () => {
    const router = await renderPage("/products/library");
    fireEvent.click(screen.getByRole("link", { name: "Return to Education & Knowledge" }));

    await screen.findByRole("heading", { name: "Six product brands. One connected vision." });
    await waitFor(() => expect(router.state.location.pathname).toBe("/products"));
    expect(screen.getByRole("article", { name: "SULTANIX Business" })).toBeVisible();
    expect(screen.queryByRole("article", { name: "SULTANIX Library" })).not.toBeInTheDocument();
  });
});
