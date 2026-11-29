import { describe, expect, it } from "vitest";
import { Route as homeRoute } from "@/routes/index";
import { Route as aboutRoute } from "@/routes/about";
import { Route as productsRoute } from "@/routes/products";
import { Route as technologyRoute } from "@/routes/technology";
import { Route as innovationRoute } from "@/routes/innovation";
import { Route as contactRoute } from "@/routes/contact";
import { Route as productDetailRoute } from "@/routes/products_.$slug";
import { studioPageHead } from "@/features/ai-studio/route-meta";
import { absoluteSeoUrl } from "@/lib/seo";

const origin = "https://sultanix-nova-company-hub.lovable.app";

describe("absolute SEO URLs", () => {
  it.each([
    [homeRoute, "/"],
    [aboutRoute, "/about"],
    [productsRoute, "/products"],
    [technologyRoute, "/technology"],
    [innovationRoute, "/innovation"],
    [contactRoute, "/contact"],
  ])("uses an absolute canonical URL for %s", (route, path) => {
    const head = route.options.head?.({} as never) as {
      links: Array<{ rel: string; href: string }>;
    };
    expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(`${origin}${path}`);
  });

  it("uses absolute canonical and Open Graph URLs for legacy product details", () => {
    const head = productDetailRoute.options.head?.({
      params: { slug: "ai-studio" },
      loaderData: { name: "AI Studio" },
    } as never) as {
      meta: Array<{ property?: string; content?: string }>;
      links: Array<{ rel: string; href: string }>;
    };
    expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
      `${origin}/products/ai-studio`,
    );
    expect(head.meta.find((meta) => meta.property === "og:url")?.content).toBe(
      `${origin}/products/ai-studio`,
    );
  });

  it("keeps Studio nested metadata noindex while using absolute URLs", () => {
    const head = studioPageHead("previewNotice", "en", "/apps/ai-studio");
    expect(head.meta.find((meta) => meta.name === "robots")?.content).toBe("noindex, nofollow");
    expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
      absoluteSeoUrl("/apps/ai-studio"),
    );
    expect(head.meta.find((meta) => meta.property === "og:url")?.content).toBe(
      absoluteSeoUrl("/apps/ai-studio"),
    );
  });
});
