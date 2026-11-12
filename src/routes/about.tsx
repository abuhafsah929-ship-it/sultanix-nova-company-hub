import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/content-pages";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About SULTANIX | SULTANIX TECHNOLOGIES LTD" },
    { name: "description", content: "Learn about SULTANIX TECHNOLOGIES LTD, the parent company behind a growing digital ecosystem of products and ventures." },
    { property: "og:title", content: "About SULTANIX | SULTANIX TECHNOLOGIES LTD" },
    { property: "og:description", content: "One technology company building a connected portfolio of digital products and ventures." },
    { property: "og:url", content: "/about" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/about" }] }),
  component: AboutPage,
});