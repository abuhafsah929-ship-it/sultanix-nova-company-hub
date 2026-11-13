import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { readStudioSearch } from "../i18n";
import { StudioRouteError, StudioRoutePending } from "../components/route-states";

function testRoot() {
  return createRootRouteWithContext<{ queryClient: QueryClient }>()({ component: Outlet });
}

describe("Studio route fallback states", () => {
  it("renders a real pending route in Arabic without a fake AI progress claim", async () => {
    const root = testRoot();
    let release!: () => void;
    const route = createRoute({
      getParentRoute: () => root,
      path: "/apps/ai-studio",
      validateSearch: readStudioSearch,
      pendingMs: 0,
      pendingMinMs: 0,
      pendingComponent: StudioRoutePending,
      loader: () =>
        new Promise<void>((resolve) => {
          release = resolve;
        }),
      component: () => <h1>Workspace loaded</h1>,
    });
    const router = createRouter({
      routeTree: root.addChildren([route]),
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: ["/apps/ai-studio?lang=ar"] }),
    });
    const loading = router.load();
    render(<RouterProvider router={router} />);
    expect(await screen.findByRole("heading", { name: "جارٍ فتح مساحة العمل…" })).toBeVisible();
    expect(screen.getByRole("main")).toHaveAttribute("dir", "rtl");
    expect(screen.getByRole("status")).toHaveTextContent("لا يُرسل أي طلب");
    await act(async () => {
      release();
      await loading;
    });
    expect(await screen.findByRole("heading", { name: "Workspace loaded" })).toBeVisible();
  });

  it("catches a failed render without displaying raw error data and can recover", async () => {
    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});
    const warningLog = vi.spyOn(console, "warn").mockImplementation(() => {});
    let fails = true;
    try {
      const root = testRoot();
      const route = createRoute({
        getParentRoute: () => root,
        path: "/apps/ai-studio",
        validateSearch: readStudioSearch,
        errorComponent: StudioRouteError,
        component: () => {
          if (fails) throw new Error("INTERNAL_TEST_DETAIL_NOT_FOR_THE_INTERFACE");
          return <h1>Recovered workspace</h1>;
        },
      });
      const router = createRouter({
        routeTree: root.addChildren([route]),
        context: { queryClient: new QueryClient() },
        history: createMemoryHistory({ initialEntries: ["/apps/ai-studio"] }),
      });
      await router.load();
      render(<RouterProvider router={router} />);
      await waitFor(() =>
        expect(
          screen.getByRole("heading", { name: "This workspace could not open." }),
        ).toBeVisible(),
      );
      expect(screen.queryByText(/INTERNAL_TEST_DETAIL/)).not.toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Back to company website" })).toHaveAttribute(
        "href",
        "/",
      );
      fails = false;
      fireEvent.click(screen.getByRole("button", { name: "Try again" }));
      await waitFor(() =>
        expect(screen.getByRole("heading", { name: "Recovered workspace" })).toBeVisible(),
      );
    } finally {
      errorLog.mockRestore();
      warningLog.mockRestore();
    }
  });
});
