import { createFileRoute } from "@tanstack/react-router";
import { InnovationPage } from "@/components/content-pages";

export const Route = createFileRoute("/innovation")({
  head: () => ({ meta: [
    { title: "Innovation | SULTANIX TECHNOLOGIES LTD" },
    { name: "description", content: "See how SULTANIX explores new ideas and develops a growing portfolio of digital products and ventures." },
    { property: "og:title", content: "Innovation | SULTANIX TECHNOLOGIES LTD" },
    { property: "og:description", content: "Exploring new ideas across the SULTANIX digital ecosystem." },
    { property: "og:url", content: "/innovation" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/innovation" }] }),
  component: InnovationPage,
});