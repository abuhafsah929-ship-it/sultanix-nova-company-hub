import { useRef, useState, type ReactNode } from "react";
import { studioMessages, type StudioLocale, type StudioText } from "./i18n";
import { createSampleProjects } from "./mocks/projects";
import { StudioContext, type StudioContextValue } from "./workspace-context";
import {
  STUDIO_PROJECT_LIMIT,
  validateProjectName,
  type PreviewProject,
  type ProjectEditorState,
  type ProjectKind,
} from "./types";

export function StudioProvider({
  locale,
  children,
}: {
  locale: StudioLocale;
  children: ReactNode;
}) {
  // Deliberately per mounted workspace: no singleton, storage, account or persistence.
  const [projects, setProjects] = useState<PreviewProject[]>(createSampleProjects);
  const [editor, setEditor] = useState<ProjectEditorState>(null);
  const [notice, setNotice] = useState<StudioContextValue["notice"]>(null);
  const nextId = useRef(0);
  const focusReturn = useRef<HTMLElement | null>(null);

  function openEditor(next: NonNullable<ProjectEditorState>) {
    focusReturn.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setNotice(null);
    setEditor(next);
  }

  function restoreFocus() {
    const target = focusReturn.current?.isConnected
      ? focusReturn.current
      : document.getElementById("ais-main");
    target?.focus();
  }

  function saveProject(title: string, kind: ProjectKind, notes: string): keyof StudioText | null {
    const result = validateProjectName(title);
    if (!result.valid) return result.reason;
    if (editor?.mode === "create" && projects.length >= STUDIO_PROJECT_LIMIT) return "projectLimit";
    if (!editor || editor.mode === "delete") return null;
    const values = {
      title: { en: result.value, ar: result.value },
      notes: { en: notes.trim().slice(0, 240), ar: notes.trim().slice(0, 240) },
      kind,
    };
    if (editor.mode === "edit") {
      const id = editor.project.id;
      setProjects((previous) =>
        previous.map((project) => (project.id === id ? { ...project, ...values } : project)),
      );
      setNotice("updated");
    } else {
      nextId.current += 1;
      const id = `session-project-${nextId.current}`;
      setProjects((previous) => [{ id, ...values, source: "session" }, ...previous]);
      setNotice("created");
    }
    setEditor(null);
    return null;
  }

  function deleteProject(id: string) {
    setProjects((previous) => previous.filter((project) => project.id !== id));
    setNotice("deleted");
    setEditor(null);
  }

  return (
    <StudioContext.Provider
      value={{
        locale,
        text: studioMessages[locale],
        projects,
        editor,
        notice,
        openEditor,
        closeEditor: () => setEditor(null),
        restoreFocus,
        saveProject,
        deleteProject,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}
