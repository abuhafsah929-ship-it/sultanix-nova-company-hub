import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { allProducts } from "@/lib/products";

function matches(path: string) {
  return createRouter({ routeTree, context: { queryClient: new QueryClient() } }).matchRoutes(path);
}

describe("AI Studio route boundary", () => {
  it.each([
    "/apps/ai-studio",
    "/apps/ai-studio/assistant",
    "/apps/ai-studio/writing",
    "/apps/ai-studio/projects",
    "/apps/ai-studio/files",
    "/apps/ai-studio/usage",
    "/apps/ai-studio/settings",
  ])("nests %s beneath the exact Studio layout", (path) => {
    expect(matches(path).some((match) => match.routeId === "/apps/ai-studio")).toBe(true);
  });

  it.each(["/", "/about", "/contact", "/innovation", "/technology", "/products"])(
    "does not apply the Studio shell to %s",
    (path) => {
      expect(matches(path).some((match) => match.routeId === "/apps/ai-studio")).toBe(false);
    },
  );

  it("keeps all fifteen product details on their existing route", () => {
    for (const product of allProducts) {
      const routeMatches = matches(`/products/${product.slug}`);
      expect(routeMatches.at(-1)?.routeId).toBe("/products_/$slug");
      expect(routeMatches.some((match) => match.routeId === "/apps/ai-studio")).toBe(false);
    }
  });

  it("does not use a broad pathname-prefix check", () => {
    expect(
      matches("/apps/ai-studiology").some((match) => match.routeId === "/apps/ai-studio"),
    ).toBe(false);
  });
});
