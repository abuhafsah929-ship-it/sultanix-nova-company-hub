import { createFileRoute } from "@tanstack/react-router";
import { TechnologyPage } from "@/components/content-pages";

export const Route = createFileRoute("/technology")({
  head: () => ({ meta: [
    { title: "Technology & Solutions | SULTANIX TECHNOLOGIES LTD" },
    { name: "description", content: "Explore SULTANIX's focus on AI-powered applications, digital products, software solutions and technology services." },
    { property: "og:title", content: "Technology & Solutions | SULTANIX TECHNOLOGIES LTD" },
    { property: "og:description", content: "A connected focus on AI, digital products, software and technology services." },
    { property: "og:url", content: "/technology" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/technology" }] }),
  component: TechnologyPage,
});