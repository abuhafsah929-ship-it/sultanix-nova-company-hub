import { absoluteSeoUrl } from "@/lib/seo";
import { studioMessages, type StudioLocale, type StudioText } from "./i18n";
import type { StudioPath } from "./types";

export function studioPageHead(page: keyof StudioText, locale: StudioLocale, path: StudioPath) {
  const text = studioMessages[locale];
  const title = `${text[page]} | SULTANIX AI Studio`;
  const description = text.previewNoticeBody;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteSeoUrl(path) },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl(path) }],
  };
}
