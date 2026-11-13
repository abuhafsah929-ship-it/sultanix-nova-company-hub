import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { Route as studioRoute } from "@/routes/apps/ai-studio";
import { Route as overviewRoute } from "@/routes/apps/ai-studio/index";
import { Route as assistantRoute } from "@/routes/apps/ai-studio/assistant";
import { Route as writingRoute } from "@/routes/apps/ai-studio/writing";
import { Route as projectsRoute } from "@/routes/apps/ai-studio/projects";
import { Route as filesRoute } from "@/routes/apps/ai-studio/files";
import { Route as usageRoute } from "@/routes/apps/ai-studio/usage";
import { Route as settingsRoute } from "@/routes/apps/ai-studio/settings";
import { readStudioSearch, studioMessages, type StudioLocale } from "../i18n";

const pages = [
  { key: "overview", path: "/", route: overviewRoute },
  { key: "assistant", path: "/assistant", route: assistantRoute },
  { key: "writing", path: "/writing", route: writingRoute },
  { key: "projects", path: "/projects", route: projectsRoute },
  { key: "files", path: "/files", route: filesRoute },
  { key: "usage", path: "/usage", route: usageRoute },
  { key: "settings", path: "/settings", route: settingsRoute },
] as const;

async function renderNavigation(locale: StudioLocale, path = "/apps/ai-studio") {
  // Use actual file-route components, not replacement screen implementations.
  // The generated tree initializes their route IDs. A test-only root avoids
  // rendering the real document shell (<html>/<head>) inside jsdom's <body>.
  expect(routeTree).toBeDefined();
  const root = createRootRouteWithContext<{ queryClient: QueryClient }>()({ component: Outlet });
  const studioComponent = studioRoute.options.component;
  if (!studioComponent) throw new Error("The Studio route must define its component.");
  const studio = createRoute({
    getParentRoute: () => root,
    path: "/apps/ai-studio",
    validateSearch: readStudioSearch,
    component: studioComponent,
  });
  const children = pages.map(({ path: childPath, route }) => {
    const component = route.options.component;
    if (!component) throw new Error(`Studio screen ${childPath} must define its component.`);
    return createRoute({ getParentRoute: () => studio, path: childPath, component });
  });
  const company = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => <h1>Company website</h1>,
  });
  const router = createRouter({
    routeTree: root.addChildren([studio.addChildren(children), company]),
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [`${path}?lang=${locale}`] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  await screen.findByRole("main");
  return router;
}

for (const locale of ["en", "ar"] as const) {
  const text = studioMessages[locale];
  describe(`Foundation section navigation (${locale})`, () => {
    for (const surface of ["sidebar", "section strip"] as const) {
      it(`navigates every section through the ${surface} links and renders the right contents`, async () => {
        const router = await renderNavigation(locale);
        const navigation = within(
          screen.getByRole("navigation", {
            name: surface === "sidebar" ? text.navigation : text.sections,
          }),
        );
        expect(navigation.getAllByRole("link")).toHaveLength(7);
        for (const page of [...pages.slice(1), pages[0]]) {
          const target = page.path === "/" ? "/apps/ai-studio" : `/apps/ai-studio${page.path}`;
          const link = navigation.getByRole("link", { name: text[page.key] });
          expect(link).toHaveAttribute("href", `${target}?lang=${locale}`);
          fireEvent.click(link);
          await waitFor(() => {
            expect(router.state.location.pathname.replace(/\/$/, "")).toBe(target);
            expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
              page.key === "overview" ? text.heroTitle : text[page.key],
            );
            expect(link).toHaveAttribute("aria-current", "page");
          });
          expect(router.state.location.search).toMatchObject({ lang: locale });
          expect(screen.getByRole("main").textContent!.length).toBeGreaterThan(100);
          if (page.key === "assistant" || page.key === "writing") {
            expect(screen.getByText(text.unavailable)).toBeInTheDocument();
            expect(screen.getByText(text.scopeLabel)).toBeInTheDocument();
          }
        }
      });
    }

    it("places all seven section links and the review revision above screen content without opening a drawer", async () => {
      await renderNavigation(locale);
      const navigation = screen.getByRole("navigation", { name: text.sections });
      expect(within(navigation).getAllByRole("link")).toHaveLength(7);
      expect(within(navigation).getByText(text.sectionHint)).toBeVisible();
      expect(within(navigation).getByText(text.navigationReview)).toBeVisible();
      expect(screen.getByRole("main").previousElementSibling).toBe(navigation);
      expect(navigation.closest(".ais-root")).toHaveAttribute(
        "data-preview-revision",
        "foundation-nav-r2",
      );
      expect(navigation).not.toHaveAttribute("hidden");
      expect(navigation).not.toHaveAttribute("aria-hidden", "true");
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("provides the same seven destinations in the labelled drawer and closes it after navigation", async () => {
      await renderNavigation(locale);
      const trigger = screen.getByRole("button", { name: text.openMenu });
      expect(trigger).toHaveTextContent(text.menu);
      fireEvent.click(trigger);
      const drawer = within(await screen.findByRole("dialog"));
      const links = within(drawer.getByRole("navigation", { name: text.navigation }));
      expect(links.getAllByRole("link")).toHaveLength(7);
      fireEvent.click(links.getByRole("link", { name: text.writing }));
      await waitFor(() =>
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(text.writing),
      );
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    });

    it("loads a direct section URL rather than falling back to the overview", async () => {
      await renderNavigation(locale, "/apps/ai-studio/settings");
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(text.settings);
      expect(screen.getByText(text.accountTitle)).toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { name: new RegExp(text.heroTitle) }),
      ).not.toBeInTheDocument();
    });
  });
}
