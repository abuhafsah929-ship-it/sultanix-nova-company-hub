import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/site";

async function renderNavigation(initialEntries = ["/about"]) {
  const root = createRootRoute({
    component: () => (
      <>
        <SiteHeader />
        <Outlet />
      </>
    ),
  });
  const pages = ["/", "/about", "/products", "/technology", "/innovation", "/contact"].map((path) =>
    createRoute({
      getParentRoute: () => root,
      path,
      component: () => (
        <main>
          <h1>{path}</h1>
        </main>
      ),
    }),
  );
  const history = createMemoryHistory({ initialEntries });
  const router = createRouter({ routeTree: root.addChildren(pages), history });
  await router.load();
  render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { name: initialEntries.at(-1), exact: true });
  return { router, history };
}

async function openMenu() {
  fireEvent.click(screen.getByRole("button", { name: "Open navigation menu", exact: true }));
  return screen.findByRole("dialog", { name: "Explore SULTANIX", exact: true });
}

async function expectMenuClosed() {
  await waitFor(() => {
    expect(
      screen.queryByRole("dialog", { name: "Explore SULTANIX", exact: true }),
    ).not.toBeInTheDocument();
  });
  await waitFor(() => {
    expect(screen.getByRole("button", { name: "Open navigation menu", exact: true })).toHaveFocus();
  });
}

describe("Mobile navigation route changes", () => {
  it("still closes when a menu link is selected", async () => {
    await renderNavigation();
    const dialog = await openMenu();
    fireEvent.click(within(dialog).getByRole("link", { name: "Products", exact: true }));
    await screen.findByRole("heading", { name: "/products", exact: true });
    await expectMenuClosed();
  });

  it("closes after programmatic navigation between non-home pages", async () => {
    const { router } = await renderNavigation();
    await openMenu();
    await act(async () => {
      await router.navigate({ to: "/contact" });
    });
    await screen.findByRole("heading", { name: "/contact", exact: true });
    await expectMenuClosed();
  });

  it("closes after browser Back navigation without a menu-link click", async () => {
    const { history } = await renderNavigation(["/", "/about"]);
    await openMenu();
    await act(async () => {
      history.back();
    });
    await screen.findByRole("heading", { name: "/", exact: true });
    await expectMenuClosed();
  });

  it("closes after browser Forward navigation between non-home pages", async () => {
    const { history } = await renderNavigation(["/about", "/products"]);
    await act(async () => {
      history.back();
    });
    await screen.findByRole("heading", { name: "/about", exact: true });
    await openMenu();
    await act(async () => {
      history.forward();
    });
    await screen.findByRole("heading", { name: "/products", exact: true });
    await expectMenuClosed();
  });

  it.each(["/about?section=team", "/about#team"])(
    "closes after a same-page URL change to %s",
    async (destination) => {
      const { history, router } = await renderNavigation();
      await openMenu();
      await act(async () => {
        history.push(destination);
      });
      await waitFor(() => expect(router.state.location.href).toBe(destination));
      await expectMenuClosed();
    },
  );

  it("closes on Back and Forward even when history entries share the same URL", async () => {
    const { history, router } = await renderNavigation();
    await act(async () => {
      history.push("/about");
    });
    await waitFor(() => expect(router.state.location.state.__TSR_index).toBe(1));
    await openMenu();
    await act(async () => {
      history.back();
    });
    await waitFor(() => expect(router.state.location.state.__TSR_index).toBe(0));
    await expectMenuClosed();
    await openMenu();
    await act(async () => {
      history.forward();
    });
    await waitFor(() => expect(router.state.location.state.__TSR_index).toBe(1));
    await expectMenuClosed();
  });

  it("keeps the menu open until navigation or dismissal, and restores Escape focus", async () => {
    await renderNavigation();
    const dialog = await openMenu();
    await act(async () => {});
    expect(dialog).toBeVisible();
    fireEvent.keyDown(dialog, { key: "Escape" });
    await expectMenuClosed();
    expect(await openMenu()).toBeVisible();
  });
});
