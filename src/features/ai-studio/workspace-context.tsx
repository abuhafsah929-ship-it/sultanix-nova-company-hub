import { createContext, useContext } from "react";
import type { StudioLocale, StudioText } from "./i18n";
import type { PreviewProject, ProjectEditorState, ProjectKind } from "./types";

export interface StudioContextValue {
  locale: StudioLocale;
  text: StudioText;
  projects: PreviewProject[];
  editor: ProjectEditorState;
  notice: "created" | "updated" | "deleted" | null;
  openEditor: (editor: NonNullable<ProjectEditorState>) => void;
  closeEditor: () => void;
  restoreFocus: () => void;
  saveProject: (title: string, kind: ProjectKind, notes: string) => keyof StudioText | null;
  deleteProject: (id: string) => void;
}

export const StudioContext = createContext<StudioContextValue | null>(null);

export function useStudio() {
  const context = useContext(StudioContext);
  if (!context) throw new Error("Studio components require a StudioProvider.");
  return context;
}
