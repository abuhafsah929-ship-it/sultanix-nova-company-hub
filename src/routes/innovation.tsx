import { absoluteSeoUrl } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { InnovationPage } from "@/components/content-pages";

export const Route = createFileRoute("/innovation")({
  head: () => ({
    meta: [
      { title: "Innovation | SULTANIX TECHNOLOGIES LTD" },
      {
        name: "description",
        content:
          "Explore SULTANIX's innovation direction, four operating divisions, six official product brands and future international ambition.",
      },
      { property: "og:title", content: "Innovation | SULTANIX TECHNOLOGIES LTD" },
      {
        property: "og:description",
        content:
          "Purpose-led innovation across SULTANIX's official divisions and six product brands, with an international ambition for the future.",
      },
      { property: "og:url", content: absoluteSeoUrl("/innovation") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl("/innovation") }],
  }),
  component: InnovationPage,
});
