import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PageHeading } from "@/components/site";

const WHATSAPP_NUMBER = "2347075789850";
const WHATSAPP_GREETING =
  "Hello SULTANIX TECHNOLOGIES LTD, I would like to learn more about your services and discuss a potential project. Please let me know how we can proceed. Thank you.";
const WHATSAPP_GREETING_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`;

export function ContactPage() {
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(
    null,
  );
  const [preparedEnquiry, setPreparedEnquiry] = useState<{ message: string; url: string } | null>(
    null,
  );
  const [invalidField, setInvalidField] = useState<string | null>(null);

  function clearFieldError(field: string) {
    setInvalidField((current) => (current === field ? null : current));
    setFeedback((current) => {
      if (current?.type === "success" || (current?.type === "error" && invalidField === field)) {
        return null;
      }
      return current;
    });
    setPreparedEnquiry(null);
  }

  function handleEnquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreparedEnquiry(null);
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("fullName") ?? "").trim();
    const company = String(values.get("company") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const service = String(values.get("service") ?? "").trim();
    const details = String(values.get("details") ?? "").trim();
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;

    const invalid = !name
      ? {
          field: "fullName",
          id: "contact-full-name",
          message: "Please enter your full name.",
        }
      : email && emailInput.validity.typeMismatch
        ? {
            field: "email",
            id: "contact-email",
            message: "Enter a valid email address, or leave this optional field blank.",
          }
        : !service
          ? {
              field: "service",
              id: "contact-service",
              message: "Please choose the project or service area closest to your enquiry.",
            }
          : !details
            ? {
                field: "details",
                id: "contact-details",
                message: "Please add a few details about your project or enquiry.",
              }
            : null;

    if (invalid) {
      setInvalidField(invalid.field);
      setFeedback({ type: "error", message: invalid.message });
      document.getElementById(invalid.id)?.focus();
      return;
    }
    setInvalidField(null);

    const message = [
      "Hello SULTANIX TECHNOLOGIES LTD, I would like to enquire about a project.",
      "",
      `Full Name: ${name}`,
      `Business/Company Name: ${company || "Not provided"}`,
      `Email Address: ${email || "Not provided"}`,
      `Project/Service Area: ${service}`,
      "Project Details:",
      details,
    ].join("\n");
    const whatsappUrl = new URL(`https://wa.me/${WHATSAPP_NUMBER}`);
    whatsappUrl.searchParams.set("text", message);
    setPreparedEnquiry({ message, url: whatsappUrl.toString() });
    setFeedback({
      type: "success",
      message:
        "Your enquiry is ready. Review the message below, then open WhatsApp to send it to SULTANIX.",
    });
  }

  return (
    <main>
      <PageHeading
        eyebrow="Contact us"
        title="Start a conversation."
        description="Interested in SULTANIX, our growing portfolio or a potential collaboration? We welcome your inquiry."
      />
      <section className="contact-content section-padding">
        <div className="contact-aside">
          <span className="section-index">SULTANIX TECHNOLOGIES LTD</span>
          <span className="contact-symbol">
            <ArrowUpRight aria-hidden="true" />
          </span>
          <p>
            Tell us what you are looking to build. We’ll continue the conversation with you on
            WhatsApp.
          </p>
          <a
            className="contact-whatsapp-button"
            href={WHATSAPP_GREETING_URL}
            target="_self"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" />
            Chat with Us on WhatsApp
            <ArrowUpRight aria-hidden="true" />
          </a>
          <span className="contact-number">WhatsApp · +234 707 578 9850</span>
        </div>
        <div className="contact-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Project enquiry
          </span>
          <h2>
            Let’s talk about
            <br />
            what’s possible.
          </h2>
          <p>
            Share a few details about your project. Continue to prepare a message for review, then
            choose Open WhatsApp to Send Enquiry to open WhatsApp. You can send the message
            yourself. This form does not send email or store your enquiry.
          </p>
          <form className="contact-enquiry-form" onSubmit={handleEnquirySubmit} noValidate>
            <label htmlFor="contact-full-name">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              aria-invalid={invalidField === "fullName" || undefined}
              aria-describedby={invalidField === "fullName" ? "contact-form-feedback" : undefined}
              onChange={() => clearFieldError("fullName")}
            />

            <label htmlFor="contact-company">
              Business/Company Name <span>(optional)</span>
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              onChange={() => clearFieldError("company")}
            />

            <label htmlFor="contact-email">
              Email Address <span>(optional)</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={invalidField === "email" || undefined}
              aria-describedby={invalidField === "email" ? "contact-form-feedback" : undefined}
              onChange={() => clearFieldError("email")}
            />

            <label htmlFor="contact-service">
              Project or Service Area <span aria-hidden="true">*</span>
            </label>
            <select
              id="contact-service"
              name="service"
              required
              defaultValue=""
              aria-invalid={invalidField === "service" || undefined}
              aria-describedby={
                invalidField === "service"
                  ? "contact-service-note contact-form-feedback"
                  : "contact-service-note"
              }
              onChange={() => clearFieldError("service")}
            >
              <option value="" disabled>
                Select an area of interest
              </option>
              <option>Web development</option>
              <option>Application development</option>
              <option>AI chatbot integration</option>
              <option>Automation</option>
              <option>UI/UX</option>
              <option>Cybersecurity</option>
              <option>Other project enquiry</option>
            </select>
            <p id="contact-service-note" className="contact-field-note">
              Choose an enquiry topic; availability and scope will be confirmed separately.
            </p>

            <label htmlFor="contact-details">
              Project Details <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-details"
              name="details"
              rows={5}
              required
              placeholder="What would you like to create or achieve?"
              aria-invalid={invalidField === "details" || undefined}
              aria-describedby={invalidField === "details" ? "contact-form-feedback" : undefined}
              onChange={() => clearFieldError("details")}
            />

            {feedback && (
              <p
                id="contact-form-feedback"
                className={`contact-form-feedback contact-form-feedback-${feedback.type}`}
                role={feedback.type === "error" ? "alert" : "status"}
              >
                {feedback.message}
              </p>
            )}
            <button className="contact-submit-button" type="submit">
              Continue to WhatsApp <MessageCircle aria-hidden="true" />
            </button>
            <p className="contact-form-note">
              Required fields are marked *. Your details are not sent until you choose to open
              WhatsApp and send the message there.
            </p>
          </form>
          {preparedEnquiry && (
            <section className="contact-enquiry-result" aria-labelledby="contact-enquiry-ready">
              <h3 id="contact-enquiry-ready">Enquiry ready to send</h3>
              <p>Review the formatted message before opening WhatsApp:</p>
              <pre>{preparedEnquiry.message}</pre>
              <a
                className="contact-submit-button contact-whatsapp-result-link"
                href={preparedEnquiry.url}
                target="_self"
                rel="noopener noreferrer"
              >
                Open WhatsApp to Send Enquiry <MessageCircle aria-hidden="true" />
              </a>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
