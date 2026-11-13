import type { PreviewProject } from "../types";

/** Synthetic metadata only. These are not generated documents or customer projects. */
export function createSampleProjects(): PreviewProject[] {
  return [
    {
      id: "sample-launch-brief",
      title: { en: "Product launch brief", ar: "موجز إطلاق منتج" },
      notes: {
        en: "An example starting point for a future writing project.",
        ar: "نقطة بداية نموذجية لمشروع كتابة مستقبلي.",
      },
      kind: "writing",
      source: "sample",
    },
    {
      id: "sample-campaign",
      title: { en: "Campaign moodboard", ar: "لوحة أفكار لحملة" },
      notes: {
        en: "An example place to organise visual ideas. No design has been generated.",
        ar: "مكان نموذجي لتنظيم الأفكار المرئية. لم يُنشأ أي تصميم.",
      },
      kind: "design",
      source: "sample",
    },
    {
      id: "sample-brand-story",
      title: { en: "Brand story outline", ar: "مخطط قصة علامة تجارية" },
      notes: {
        en: "An example video project outline. No video or audio has been generated.",
        ar: "مخطط نموذجي لمشروع فيديو. لم يُنشأ فيديو أو صوت.",
      },
      kind: "video",
      source: "sample",
    },
  ];
}
