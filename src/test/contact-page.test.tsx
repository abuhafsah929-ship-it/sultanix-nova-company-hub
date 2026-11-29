import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactPage } from "@/components/content-pages";

async function renderContactPage() {
  const root = createRootRoute();
  const contact = createRoute({
    getParentRoute: () => root,
    path: "/contact",
    component: ContactPage,
  });
  const router = createRouter({
    routeTree: root.addChildren([contact]),
    history: createMemoryHistory({ initialEntries: ["/contact"] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
}

function fillRequiredFields() {
  fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Ada Okafor" } });
  fireEvent.change(screen.getByLabelText(/project or service area/i), {
    target: { value: "Web development" },
  });
  fireEvent.change(screen.getByLabelText(/project details/i), {
    target: { value: "We need a customer portal." },
  });
}

describe("Contact page WhatsApp enquiries", () => {
  afterEach(() => vi.restoreAllMocks());

  it("links directly to the official WhatsApp number with a greeting and safe mobile navigation", async () => {
    await renderContactPage();
    const link = screen.getByRole("link", { name: /chat with us on whatsapp/i });
    const url = new URL(link.getAttribute("href")!);

    expect(url.origin + url.pathname).toBe("https://wa.me/2347075789850");
    expect(url.searchParams.get("text")).toMatch(/Hello SULTANIX TECHNOLOGIES LTD/);
    expect(url.searchParams.get("text")).toMatch(/discuss a potential project/);
    expect(link).toHaveAttribute("target", "_self");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("explains that submission prepares a message and WhatsApp opens only from the follow-up link", async () => {
    await renderContactPage();

    expect(
      screen.getByText(
        "Share a few details about your project. Continue to prepare a message for review, then choose Open WhatsApp to Send Enquiry to open WhatsApp. You can send the message yourself. This form does not send email or store your enquiry.",
      ),
    ).toBeVisible();
  });

  it("validates each required field with a specific, accessible message", async () => {
    await renderContactPage();
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, "click");
    const submit = () =>
      fireEvent.click(screen.getByRole("button", { name: /continue to whatsapp/i }));

    submit();
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter your full name.");
    expect(screen.getByLabelText(/full name/i)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/full name/i)).toHaveAttribute(
      "aria-describedby",
      "contact-form-feedback",
    );

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Ada Okafor" } });
    submit();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please choose the project or service area",
    );

    fireEvent.change(screen.getByLabelText(/project or service area/i), {
      target: { value: "Web development" },
    });
    submit();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please add a few details about your project",
    );
    expect(anchorClick).not.toHaveBeenCalled();
    expect(
      screen.queryByRole("link", { name: /open whatsapp to send enquiry/i }),
    ).not.toBeInTheDocument();
  });

  it("accepts a blank optional email and company name", async () => {
    await renderContactPage();
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Ada Okafor" } });
    fireEvent.change(screen.getByLabelText(/project or service area/i), {
      target: { value: "Web development" },
    });
    fireEvent.change(screen.getByLabelText(/project details/i), {
      target: { value: "A simple booking page." },
    });

    fireEvent.click(screen.getByRole("button", { name: /continue to whatsapp/i }));

    expect(screen.getByRole("status")).toHaveTextContent("Your enquiry is ready");
    const message = screen.getByText(
      /Full Name: Ada Okafor[\s\S]*Business\/Company Name: Not provided/,
    );
    expect(message).toBeVisible();
    expect(message).toHaveTextContent("Email Address: Not provided");
  });

  it("rejects an invalid optional email when the required fields are complete", async () => {
    await renderContactPage();
    fillRequiredFields();
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "not-an-email" },
    });
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, "click");

    fireEvent.click(screen.getByRole("button", { name: /continue to whatsapp/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid email address, or leave this optional field blank.",
    );
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute("aria-invalid", "true");
    expect(anchorClick).not.toHaveBeenCalled();
  });

  it("formats visitor details into the correct WhatsApp message without sending automatically", async () => {
    await renderContactPage();
    fillRequiredFields();
    fireEvent.change(screen.getByLabelText(/business\/company name/i), {
      target: { value: "Example Ventures" },
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: "ada@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/project details/i), {
      target: { value: "We need a customer portal & booking flow. Budget: ₦250,000." },
    });
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, "click");

    fireEvent.click(screen.getByRole("button", { name: /continue to whatsapp/i }));

    expect(screen.getByRole("status")).toHaveTextContent(
      "Review the message below, then open WhatsApp to send it",
    );
    expect(screen.getByRole("heading", { name: "Enquiry ready to send" })).toBeVisible();
    expect(anchorClick).not.toHaveBeenCalled();

    const link = screen.getByRole("link", { name: "Open WhatsApp to Send Enquiry" });
    const url = new URL(link.getAttribute("href")!);
    expect(url.origin + url.pathname).toBe("https://wa.me/2347075789850");
    expect(link).toHaveAttribute("target", "_self");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    const message = url.searchParams.get("text");
    expect(message).toContain("Full Name: Ada Okafor");
    expect(message).toContain("Business/Company Name: Example Ventures");
    expect(message).toContain("Email Address: ada@example.com");
    expect(message).toContain("Project/Service Area: Web development");
    expect(message).toContain("We need a customer portal & booking flow. Budget: ₦250,000.");
    expect(document.querySelector(".contact-enquiry-result pre")?.textContent).toBe(message);
  });
});
