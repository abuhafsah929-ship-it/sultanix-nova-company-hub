import { absoluteSeoUrl } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { TechnologyPage } from "@/components/content-pages";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology & Solutions | SULTANIX TECHNOLOGIES LTD" },
      {
        name: "description",
        content:
          "Explore SULTANIX TECHNOLOGIES LTD's technology approach, four operating divisions, six official product brands and responsible development principles.",
      },
      { property: "og:title", content: "Technology & Solutions | SULTANIX TECHNOLOGIES LTD" },
      {
        property: "og:description",
        content:
          "How SULTANIX approaches technology across its divisions, official products and development principles.",
      },
      { property: "og:url", content: absoluteSeoUrl("/technology") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl("/technology") }],
  }),
  component: TechnologyPage,
});
