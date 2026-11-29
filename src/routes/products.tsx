import { absoluteSeoUrl } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/content-pages";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Our Products | SULTANIX TECHNOLOGIES LTD" },
      {
        name: "description",
        content:
          "Explore the six official SULTANIX product brands: Business, Assist, Edu, Secure, Intelligence and AI Studio.",
      },
      { property: "og:title", content: "Our Products | SULTANIX TECHNOLOGIES LTD" },
      {
        property: "og:description",
        content: "Discover six focused product brands across the SULTANIX technology portfolio.",
      },
      { property: "og:url", content: absoluteSeoUrl("/products") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl("/products") }],
  }),
  component: ProductsPage,
});
