import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import { StudioProvider } from "../workspace-provider";
import { useStudio } from "../workspace-context";
import { STUDIO_PROJECT_LIMIT } from "../types";

function workspace() {
  return renderHook(useStudio, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <StudioProvider locale="en">{children}</StudioProvider>
    ),
  });
}

describe("temporary Studio workspace", () => {
  it("enforces the twenty-project demo limit while still allowing edits", () => {
    const { result } = workspace();
    for (let index = 3; index < STUDIO_PROJECT_LIMIT; index += 1) {
      act(() => result.current.openEditor({ mode: "create" }));
      act(() => expect(result.current.saveProject(`Idea ${index}`, "general", "")).toBeNull());
    }
    expect(result.current.projects).toHaveLength(20);
    act(() => result.current.openEditor({ mode: "create" }));
    act(() =>
      expect(result.current.saveProject("One too many", "general", "")).toBe("projectLimit"),
    );
    expect(result.current.projects).toHaveLength(20);
    expect(result.current.editor?.mode).toBe("create");
    const existing = result.current.projects[0]!;
    act(() => result.current.openEditor({ mode: "edit", project: existing }));
    act(() => expect(result.current.saveProject("Still editable", "design", "")).toBeNull());
    expect(result.current.projects[0]?.title.en).toBe("Still editable");
    expect(result.current.projects).toHaveLength(20);
  });

  it("releases one demo slot when a project is deleted", () => {
    const { result } = workspace();
    act(() => result.current.deleteProject("sample-launch-brief"));
    act(() => result.current.openEditor({ mode: "create" }));
    act(() => result.current.saveProject("Replacement", "video", ""));
    expect(result.current.projects).toHaveLength(3);
    expect(result.current.projects[0]).toMatchObject({ kind: "video", source: "session" });
    expect(result.current.projects.some((project) => project.id === "sample-launch-brief")).toBe(
      false,
    );
  });

  it("keeps notes bounded and does not automatically translate user content", () => {
    const { result } = workspace();
    act(() => result.current.openEditor({ mode: "create" }));
    act(() => result.current.saveProject("  فكرة   جديدة  ", "writing", "x".repeat(300)));
    expect(result.current.projects[0]?.title).toEqual({ en: "فكرة جديدة", ar: "فكرة جديدة" });
    expect(result.current.projects[0]?.notes.en).toHaveLength(240);
    expect(result.current.projects[0]?.notes.ar).toHaveLength(240);
  });

  it("does not mutate a second mounted workspace", () => {
    const first = workspace();
    const second = workspace();
    act(() => first.result.current.openEditor({ mode: "create" }));
    act(() => first.result.current.saveProject("Only in the first workspace", "general", ""));
    expect(first.result.current.projects).toHaveLength(4);
    expect(second.result.current.projects).toHaveLength(3);
    expect(second.result.current.editor).toBeNull();
  });

  it("leaves data unchanged when an editor is cancelled or validation fails", () => {
    const { result } = workspace();
    act(() => result.current.openEditor({ mode: "create" }));
    act(() => expect(result.current.saveProject(" ", "general", "")).toBe("nameRequired"));
    expect(result.current.projects).toHaveLength(3);
    act(() => result.current.closeEditor());
    expect(result.current.editor).toBeNull();
    expect(result.current.projects).toHaveLength(3);
  });
});
