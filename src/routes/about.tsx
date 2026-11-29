import { absoluteSeoUrl } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/content-pages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SULTANIX | SULTANIX TECHNOLOGIES LTD" },
      {
        name: "description",
        content:
          "Meet SULTANIX TECHNOLOGIES LTD, the parent technology company behind its product brands and professional technology services.",
      },
      { property: "og:title", content: "About SULTANIX | SULTANIX TECHNOLOGIES LTD" },
      {
        property: "og:description",
        content: "Our vision, mission, four operating divisions and six official product brands.",
      },
      { property: "og:url", content: absoluteSeoUrl("/about") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl("/about") }],
  }),
  component: AboutPage,
});
