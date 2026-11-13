import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
  useSearch,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { readStudioSearch } from "../i18n";
import { StudioFoundation } from "../layouts/studio-layout";
import {
  CapabilityScreen,
  DashboardScreen,
  FilesScreen,
  ProjectsScreen,
  SettingsScreen,
  UsageScreen,
  StudioNotFoundScreen,
} from "../screens/foundation-screens";

function TestFoundation() {
  const search = useSearch({ strict: false });
  return <StudioFoundation locale={readStudioSearch(search).lang} />;
}

async function renderFoundation(path = "/apps/ai-studio") {
  const root = createRootRouteWithContext<{ queryClient: QueryClient }>()({ component: Outlet });
  const studio = createRoute({
    getParentRoute: () => root,
    path: "/apps/ai-studio",
    validateSearch: readStudioSearch,
    component: TestFoundation,
    notFoundComponent: StudioNotFoundScreen,
  });
  const pages = [
    createRoute({ getParentRoute: () => studio, path: "/", component: DashboardScreen }),
    createRoute({ getParentRoute: () => studio, path: "/projects", component: ProjectsScreen }),
    createRoute({ getParentRoute: () => studio, path: "/files", component: FilesScreen }),
    createRoute({ getParentRoute: () => studio, path: "/usage", component: UsageScreen }),
    createRoute({ getParentRoute: () => studio, path: "/settings", component: SettingsScreen }),
    createRoute({
      getParentRoute: () => studio,
      path: "/assistant",
      component: () => <CapabilityScreen kind="assistant" />,
    }),
    createRoute({
      getParentRoute: () => studio,
      path: "/writing",
      component: () => <CapabilityScreen kind="writing" />,
    }),
  ];
  const home = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => <h1>Company website</h1>,
  });
  const router = createRouter({
    routeTree: root.addChildren([studio.addChildren(pages), home]),
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  const result = render(<RouterProvider router={router} />);
  await screen.findByRole("main");
  return { ...result, router };
}

async function openNewProject() {
  fireEvent.click(screen.getByRole("button", { name: "New project" }));
  return within(await screen.findByRole("dialog"));
}

describe("AI Studio Foundation interface", () => {
  it("shows honest development status, labelled samples and all ten planned workspaces", async () => {
    await renderFoundation();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Make room for");
    expect(screen.getAllByText("Sample project")).toHaveLength(3);
    expect(screen.getByText("No account connected")).toBeVisible();
    expect(screen.getByText(/changes stay in memory and reset on reload/)).toBeVisible();
    expect(screen.getByText("Video Studio")).toBeVisible();
    expect(screen.getAllByText("Planned")).toHaveLength(8);
    expect(screen.queryByRole("textbox", { name: /password/i })).not.toBeInTheDocument();
  });

  it("creates a temporary project and announces the result", async () => {
    await renderFoundation();
    const dialog = await openNewProject();
    fireEvent.change(dialog.getByLabelText("Project name"), { target: { value: "A useful idea" } });
    fireEvent.click(dialog.getByRole("button", { name: "Create project" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(screen.getByRole("heading", { name: "A useful idea" })).toBeVisible();
    expect(screen.getByText("Project created for this session.")).toHaveAttribute("role", "status");
  });

  it("rejects a whitespace-only project name", async () => {
    await renderFoundation();
    const dialog = await openNewProject();
    fireEvent.change(dialog.getByLabelText("Project name"), { target: { value: "   " } });
    fireEvent.click(dialog.getByRole("button", { name: "Create project" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Enter a project name.");
    expect(dialog.getByLabelText("Project name")).toHaveFocus();
  });

  it("edits project metadata without treating it as AI content generation", async () => {
    await renderFoundation();
    fireEvent.click(screen.getByRole("button", { name: "Edit project: Product launch brief" }));
    const dialog = within(await screen.findByRole("dialog"));
    expect(dialog.getByText(/does not generate content/)).toBeVisible();
    fireEvent.change(dialog.getByLabelText("Project name"), { target: { value: "Revised idea" } });
    fireEvent.click(dialog.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByRole("heading", { name: "Revised idea" })).toBeVisible();
  });

  it("requires explicit confirmation to delete and allows cancellation", async () => {
    await renderFoundation();
    fireEvent.click(screen.getByRole("button", { name: "Delete project: Product launch brief" }));
    let dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    expect(screen.getByRole("heading", { name: "Product launch brief" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Delete project: Product launch brief" }));
    dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(dialog.getByRole("button", { name: "Delete project" }));
    await waitFor(() =>
      expect(
        screen.queryByRole("heading", { name: "Product launch brief" }),
      ).not.toBeInTheDocument(),
    );
    expect(screen.getAllByText("Sample project")).toHaveLength(2);
  });

  it("searches, filters and clears an empty result state", async () => {
    await renderFoundation("/apps/ai-studio/projects");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "launch" } });
    expect(screen.getAllByText("Sample project")).toHaveLength(1);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "video" } });
    expect(screen.getByRole("heading", { name: "No matching projects" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getAllByText("Sample project")).toHaveLength(3);
  });

  it("renders Arabic and RTL on a direct visit", async () => {
    const { container } = await renderFoundation("/apps/ai-studio?lang=ar");
    const workspace = container.querySelector(".ais-root");
    expect(workspace).toHaveAttribute("lang", "ar");
    expect(workspace).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("امنح مساحة");
    expect(screen.getByRole("heading", { name: "موجز إطلاق منتج" })).toBeVisible();
    expect(
      within(screen.getByRole("navigation", { name: "التنقل في مساحة العمل" })).getByRole("link", {
        name: "المشاريع",
      }),
    ).toHaveAttribute("href", "/apps/ai-studio/projects?lang=ar");
  });

  it("switches language on the current page without discarding session projects", async () => {
    const { router } = await renderFoundation();
    const dialog = await openNewProject();
    fireEvent.change(dialog.getByLabelText("Project name"), {
      target: { value: "User-entered title" },
    });
    fireEvent.click(dialog.getByRole("button", { name: "Create project" }));
    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Workspace navigation" })).getByRole("link", {
        name: "Projects",
      }),
    );
    await screen.findByRole("heading", { name: "Projects", level: 1 });
    fireEvent.click(screen.getByRole("link", { name: "Switch interface to Arabic" }));
    expect(await screen.findByRole("heading", { name: "المشاريع", level: 1 })).toBeVisible();
    expect(screen.getByRole("heading", { name: "User-entered title" })).toBeVisible();
    expect(router.state.location.pathname).toBe("/apps/ai-studio/projects");
  });

  it("provides Arabic validation messages in a correctly directed dialog", async () => {
    await renderFoundation("/apps/ai-studio?lang=ar");
    fireEvent.click(screen.getByRole("button", { name: "مشروع جديد" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAttribute("dir", "rtl");
    expect(dialog).toHaveAttribute("lang", "ar");
    fireEvent.click(within(dialog).getByRole("button", { name: "إنشاء مشروع" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("أدخل اسمًا للمشروع.");
  });

  it("does not persist project content or send provider requests", async () => {
    const storage = vi.spyOn(Storage.prototype, "setItem");
    const fetch = vi.spyOn(globalThis, "fetch");
    try {
      const first = await renderFoundation();
      const dialog = await openNewProject();
      fireEvent.change(dialog.getByLabelText("Project name"), {
        target: { value: "Temporary only" },
      });
      fireEvent.click(dialog.getByRole("button", { name: "Create project" }));
      first.unmount();
      await renderFoundation();
      expect(screen.queryByRole("heading", { name: "Temporary only" })).not.toBeInTheDocument();
      expect(screen.getAllByText("Sample project")).toHaveLength(3);
      expect(storage).not.toHaveBeenCalled();
      expect(fetch).not.toHaveBeenCalled();
    } finally {
      storage.mockRestore();
      fetch.mockRestore();
    }
  });

  it("keeps uploads unavailable rather than collecting unprotected files", async () => {
    const { container } = await renderFoundation("/apps/ai-studio/files");
    expect(screen.getByRole("button", { name: "Uploads unavailable" })).toBeDisabled();
    expect(container.querySelector('input[type="file"]')).toBeNull();
    expect(screen.getByText("No cloud storage connected")).toBeVisible();
  });

  it.each(["assistant", "writing"])("does not pretend %s is a working AI service", async (page) => {
    await renderFoundation(`/apps/ai-studio/${page}`);
    expect(screen.getByText("AI is not connected")).toBeVisible();
    expect(screen.getByText("PLANNED NEXT · NOT AVAILABLE YET")).toBeVisible();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("distinguishes preview indicators from actual provider or Arena balances", async () => {
    await renderFoundation("/apps/ai-studio/usage");
    expect(screen.getByText("₦0")).toBeVisible();
    expect(screen.getByText(/not Arena credits/)).toBeVisible();
    expect(screen.getByText(/Live usage accounting is not implemented/)).toBeVisible();
  });

  it("focuses the name field on opening and leaves projects unchanged on cancel", async () => {
    await renderFoundation();
    const dialog = await openNewProject();
    expect(dialog.getByLabelText("Project name")).toHaveFocus();
    fireEvent.change(dialog.getByLabelText("Project name"), { target: { value: "Unsubmitted" } });
    fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("heading", { name: "Unsubmitted" })).not.toBeInTheDocument();
    expect(screen.getAllByText("Sample project")).toHaveLength(3);
  });

  it("treats markup-like project names as plain text", async () => {
    const { container } = await renderFoundation();
    const dialog = await openNewProject();
    const title = '<img src=x onerror="alert(1)">';
    fireEvent.change(dialog.getByLabelText("Project name"), { target: { value: title } });
    fireEvent.click(dialog.getByRole("button", { name: "Create project" }));
    expect(await screen.findByRole("heading", { name: title })).toBeVisible();
    expect(container.querySelector('img[src="x"]')).toBeNull();
  });

  it("provides an actionable empty project collection after deleting every sample", async () => {
    await renderFoundation("/apps/ai-studio/projects");
    for (const title of ["Product launch brief", "Campaign moodboard", "Brand story outline"]) {
      fireEvent.click(screen.getByRole("button", { name: `Delete project: ${title}` }));
      const dialog = within(await screen.findByRole("dialog"));
      expect(dialog.getByRole("button", { name: "Cancel" })).toHaveFocus();
      fireEvent.click(dialog.getByRole("button", { name: "Delete project" }));
    }
    expect(
      await screen.findByRole("heading", { name: "Your next idea belongs here." }),
    ).toBeVisible();
    expect(screen.queryByRole("heading", { name: "No matching projects" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Create project" }).length).toBeGreaterThan(0);
  });

  it("keeps an unknown Studio path inside one workspace and one main landmark", async () => {
    const { container } = await renderFoundation("/apps/ai-studio/missing?lang=ar");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "صفحة مساحة العمل هذه غير موجودة.",
    );
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(container.querySelectorAll(".ais-root")).toHaveLength(1);
  });
});
