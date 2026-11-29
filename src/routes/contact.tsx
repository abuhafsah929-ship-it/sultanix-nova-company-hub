import { absoluteSeoUrl } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/content-pages";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SULTANIX | SULTANIX TECHNOLOGIES LTD" },
      {
        name: "description",
        content:
          "Contact SULTANIX TECHNOLOGIES LTD about products, business opportunities and collaboration.",
      },
      { property: "og:title", content: "Contact SULTANIX | SULTANIX TECHNOLOGIES LTD" },
      {
        property: "og:description",
        content: "Start a conversation with SULTANIX TECHNOLOGIES LTD.",
      },
      { property: "og:url", content: absoluteSeoUrl("/contact") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl("/contact") }],
  }),
  component: ContactPage,
});
