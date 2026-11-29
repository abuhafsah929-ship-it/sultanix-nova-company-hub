import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "@/routes/index";
import { officialProducts } from "@/lib/products";

async function renderHome() {
  const root = createRootRoute({ component: Outlet });
  const home = createRoute({ getParentRoute: () => root, path: "/", component: HomePage });
  const products = createRoute({
    getParentRoute: () => root,
    path: "/products",
    component: () => <p>Official products destination</p>,
  });
  const about = createRoute({
    getParentRoute: () => root,
    path: "/about",
    component: () => <p>About destination</p>,
  });
  const contact = createRoute({
    getParentRoute: () => root,
    path: "/contact",
    component: () => <p>Contact destination</p>,
  });
  const router = createRouter({
    routeTree: root.addChildren([home, products, about, contact]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}

describe("SULTANIX Home page", () => {
  it("introduces the parent company without implying live AI products", async () => {
    await renderHome();
    expect(
      screen.getByRole("heading", { level: 1, name: /Technology.*With a wider.*horizon/i }),
    ).toBeVisible();
    expect(
      screen.getByText(
        /parent technology company behind its product brands and professional technology services/i,
      ),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /One company\. A connected vision\./i }),
    ).toBeVisible();
    expect(screen.getByText(/aim to build useful, responsible technology/i)).toBeVisible();
    expect(screen.queryByText(/AI-powered applications/i)).not.toBeInTheDocument();
  });

  it("presents exactly the four official operating divisions", async () => {
    await renderHome();
    const divisions = screen.getByRole("region", { name: /Four areas of focus/i });
    for (const division of [
      "Software Products",
      "Digital Solutions",
      "AI & Automation",
      "Cybersecurity",
    ]) {
      expect(within(divisions).getByRole("heading", { name: division })).toBeVisible();
    }
    expect(within(divisions).getAllByRole("article")).toHaveLength(4);
    expect(screen.getByRole("link", { name: /Software Products/ })).toHaveAttribute(
      "href",
      "#division-software-products",
    );
    expect(screen.getByRole("link", { name: /Cybersecurity/ })).toHaveAttribute(
      "href",
      "#division-cybersecurity",
    );
    expect(
      within(divisions).getByText(/Planned capabilities are not live offerings/i),
    ).toBeVisible();
  });

  it("shows only the six official brands with correct statuses and Products links", async () => {
    await renderHome();
    const section = screen.getByRole("region", { name: /Six products/i });
    const cards = within(section).getAllByRole("link", { name: /View official product details/ });
    expect(cards).toHaveLength(6);
    for (const product of officialProducts) {
      const card = within(section).getByRole("link", {
        name: new RegExp(`${product.name}, ${product.status}`),
      });
      expect(card).toHaveAttribute("href", "/products");
    }
    expect(within(section).getAllByText("Planned")).toHaveLength(5);
    expect(within(section).getAllByText("Foundation Preview")).toHaveLength(1);
    expect(
      within(section).getByText(/does not provide live AI or production services/i),
    ).toBeVisible();
    for (const legacyName of ["SULTANIX Chef AI", "SULTANIX Automation", "SULTANIX Learning"]) {
      expect(within(section).queryByText(legacyName)).not.toBeInTheDocument();
    }
    expect(
      within(section).getByRole("link", { name: /Explore the official Products page/ }),
    ).toHaveAttribute("href", "/products");
  });

  it("qualifies every proposed professional service and links to Products and Contact", async () => {
    await renderHome();
    const services = screen.getByRole("region", { name: /Practical digital work/i });
    for (const service of [
      "Web development",
      "Application development",
      "AI chatbot integration",
      "Automation",
      "UI/UX",
      "Cybersecurity",
    ]) {
      expect(within(services).getByRole("heading", { name: service })).toBeVisible();
    }
    expect(within(services).getByText(/availability and scope will be confirmed/i)).toBeVisible();
    const closing = screen.getByRole("region", { name: /Good things begin/i });
    expect(within(closing).getByRole("link", { name: /Explore products/ })).toHaveAttribute(
      "href",
      "/products",
    );
    expect(within(closing).getByRole("link", { name: /Contact SULTANIX/ })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});
