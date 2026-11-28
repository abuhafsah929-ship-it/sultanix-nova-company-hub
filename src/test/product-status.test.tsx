import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { PRODUCT_STATUS_LABEL, allProducts, officialProducts } from "@/lib/products";

async function renderPage(initialRoute: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [initialRoute] }),
  });
  await router.load();
  return render(<RouterProvider router={router} />);
}

describe("Product page information honesty", () => {
  it("shows the product description only once on a product page", async () => {
    await renderPage("/products/chef-ai");

    const description = allProducts.find((product) => product.slug === "chef-ai")?.description;
    expect(description).toBeTruthy();
    expect(screen.getAllByText(description as string)).toHaveLength(1);
  });

  it("uses one standard status wording on a product page", async () => {
    await renderPage("/products/chef-ai");

    expect(screen.getAllByText(PRODUCT_STATUS_LABEL)).toHaveLength(1);
    expect(screen.queryByText("Launch status to be confirmed")).not.toBeInTheDocument();
  });

  it("uses each approved status on the six official product cards", async () => {
    await renderPage("/products");

    expect(screen.getAllByText("Planned")).toHaveLength(5);
    expect(screen.getAllByText("Foundation Preview")).toHaveLength(1);
    expect(screen.queryByText(PRODUCT_STATUS_LABEL)).not.toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(officialProducts.length);
  });

  it("keeps the catalog free of invented links, statuses and dates", () => {
    for (const product of allProducts) {
      expect(Object.keys(product).sort()).toEqual([
        "category",
        "description",
        "icon",
        "name",
        "slug",
      ]);
    }
  });
});
