import { createFileRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/components/content-pages";

export const Route = createFileRoute("/products")({
  head: () => ({ meta: [
    { title: "Our Products | SULTANIX TECHNOLOGIES LTD" },
    { name: "description", content: "Explore the SULTANIX portfolio of AI, business, education and digital venture products." },
    { property: "og:title", content: "Our Products | SULTANIX TECHNOLOGIES LTD" },
    { property: "og:description", content: "Discover the products and digital ventures in the SULTANIX ecosystem." },
    { property: "og:url", content: "/products" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/products" }] }),
  component: ProductsPage,
});