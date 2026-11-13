import type { StudioLocale, StudioText } from "./i18n";

export const STUDIO_BASE = "/apps/ai-studio";
export const STUDIO_PROJECT_LIMIT = 20;
export const projectKinds = ["general", "writing", "design", "video"] as const;
export type ProjectKind = (typeof projectKinds)[number];

export type StudioPath =
  | "/apps/ai-studio"
  | "/apps/ai-studio/assistant"
  | "/apps/ai-studio/writing"
  | "/apps/ai-studio/projects"
  | "/apps/ai-studio/files"
  | "/apps/ai-studio/usage"
  | "/apps/ai-studio/settings";

export interface PreviewProject {
  id: string;
  title: Record<StudioLocale, string>;
  notes: Record<StudioLocale, string>;
  kind: ProjectKind;
  source: "sample" | "session";
}

export type ProjectEditorState =
  { mode: "create" } | { mode: "edit" | "delete"; project: PreviewProject } | null;

export function validateProjectName(
  value: string,
):
  | { valid: true; value: string }
  | { valid: false; reason: "nameRequired" | "nameTooLong" | "invalidName" } {
  if (
    Array.from(value).some(
      (character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127,
    )
  )
    return { valid: false, reason: "invalidName" };
  const name = value.trim().replace(/\s+/g, " ");
  if (!name) return { valid: false, reason: "nameRequired" };
  if (name.length > 80) return { valid: false, reason: "nameTooLong" };
  return { valid: true, value: name };
}

export function filterPreviewProjects(
  projects: PreviewProject[],
  query: string,
  kind: ProjectKind | "all",
  locale: StudioLocale,
): PreviewProject[] {
  const search = query.trim().toLocaleLowerCase(locale);
  return projects.filter(
    (project) =>
      (kind === "all" || project.kind === kind) &&
      project.title[locale].toLocaleLowerCase(locale).includes(search),
  );
}

export function projectKindLabel(kind: ProjectKind, text: StudioText) {
  return {
    general: text.general,
    writing: text.writingType,
    design: text.designType,
    video: text.videoType,
  }[kind];
}
