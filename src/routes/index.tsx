import { absoluteSeoUrl } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  Layers3,
  ShieldCheck,
} from "lucide-react";
import orbitalArtwork from "@/assets/sultanix-orbital.webp";
import { HomePortfolio } from "@/components/home-portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SULTANIX TECHNOLOGIES LTD | Technology for what comes next" },
      {
        name: "description",
        content:
          "SULTANIX TECHNOLOGIES LTD is the parent technology company behind six product brands and professional technology services.",
      },
      {
        property: "og:title",
        content: "SULTANIX TECHNOLOGIES LTD | Technology for what comes next",
      },
      {
        property: "og:description",
        content:
          "The parent technology company behind six product brands and intended professional technology services.",
      },
      { property: "og:url", content: absoluteSeoUrl("/") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteSeoUrl("/") }],
  }),
  component: HomePage,
});

const focusAreas = [
  { label: "Software Products", href: "#division-software-products", Icon: Layers3 },
  { label: "Digital Solutions", href: "#division-digital-solutions", Icon: Compass },
  { label: "AI & Automation", href: "#division-ai-automation", Icon: Cpu },
  { label: "Cybersecurity", href: "#division-cybersecurity", Icon: ShieldCheck },
];

export function HomePage() {
  return (
    <main id="main-content" className="premium-home" tabIndex={-1}>
      <section className="premium-hero" aria-labelledby="hero-heading">
        <div className="premium-hero-art" aria-hidden="true">
          <img
            src={orbitalArtwork}
            alt=""
            width={1536}
            height={1024}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="premium-container premium-hero-inner">
          <div className="premium-hero-copy">
            <span className="premium-eyebrow premium-eyebrow-light">
              <span />
              Independent thinking. Connected possibilities.
            </span>
            <h1 id="hero-heading">
              Technology.
              <br />
              With a wider
              <br />
              <span>horizon.</span>
            </h1>
            <p>
              SULTANIX TECHNOLOGIES LTD is the parent technology company behind its product brands
              and professional technology services. We are building useful digital products and
              solutions across software, digital experiences, AI and automation, and cybersecurity.
            </p>
            <div className="premium-hero-actions">
              <Link to="/products" className="premium-button premium-button-gold">
                Explore our products <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to="/about" className="premium-link premium-link-light">
                Meet the company <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="premium-hero-caption" aria-hidden="true">
            <span className="premium-crosshair" />
            <span>
              A wider perspective.
              <br />A connected future.
            </span>
          </div>
          <a href="#company" className="premium-scroll-link">
            <span>Discover SULTANIX</span>
            <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </section>

      <nav className="premium-focus-strip" aria-label="Operating divisions">
        <div className="premium-container">
          {focusAreas.map(({ label, href, Icon }) => (
            <a key={label} href={href}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>

      <section
        id="company"
        className="premium-company premium-section"
        aria-labelledby="company-heading"
      >
        <div className="premium-container premium-company-grid">
          <div className="premium-section-marker">
            <span className="premium-eyebrow">
              <span />
              The company
            </span>
            <span className="premium-section-number" aria-hidden="true">
              01 / SULTANIX
            </span>
          </div>
          <div className="premium-company-copy">
            <h2 id="company-heading">
              One company.
              <br />
              <span>A connected vision.</span>
            </h2>
            <div className="premium-company-detail">
              <p>
                SULTANIX TECHNOLOGIES LTD brings its product brands and professional technology
                services together under one parent company. We aim to build useful, responsible
                technology that can grow with the needs of people and organisations.
              </p>
              <Link to="/about" className="premium-link">
                Get to know SULTANIX <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="divisions"
        className="home-divisions premium-section"
        aria-labelledby="divisions-heading"
      >
        <div className="premium-container">
          <div className="premium-divisions-heading">
            <span className="premium-eyebrow">
              <span />
              Our operating divisions
            </span>
            <h2 id="divisions-heading">
              Four areas of focus. <span>One connected company.</span>
            </h2>
          </div>
          <div className="premium-divisions-grid">
            <article id="division-software-products" className="premium-division-card">
              <span className="premium-division-index">01</span>
              <h3>Software Products</h3>
              <p>
                A portfolio of digital products shaped around practical needs in business, education
                and productivity.
              </p>
            </article>
            <article id="division-digital-solutions" className="premium-division-card">
              <span className="premium-division-index">02</span>
              <h3>Digital Solutions</h3>
              <p>
                Digital experiences and connected systems shaped around organisational needs.
                Specific offerings will be shared as confirmed.
              </p>
            </article>
            <article id="division-ai-automation" className="premium-division-card">
              <span className="premium-division-index">03</span>
              <h3>AI &amp; Automation</h3>
              <p>
                Exploring AI and automation concepts for assistance, communication and workflows.
                Planned capabilities are not live offerings.
              </p>
            </article>
            <article id="division-cybersecurity" className="premium-division-card">
              <span className="premium-division-index">04</span>
              <h3>Cybersecurity</h3>
              <p>
                A planned focus that includes cybersecurity assessments, website protection,
                monitoring and security awareness.
              </p>
            </article>
          </div>
        </div>
      </section>

      <HomePortfolio />

      <section className="premium-perspective premium-section" aria-labelledby="services-heading">
        <div className="premium-container">
          <div className="premium-perspective-top">
            <span className="premium-eyebrow premium-eyebrow-light">
              <span />
              Professional technology services
            </span>
            <span className="premium-section-number" aria-hidden="true">
              04 / INTENDED SERVICES
            </span>
          </div>
          <div className="premium-perspective-grid">
            <div>
              <h2 id="services-heading">
                Practical digital work.
                <br />
                <span>Shaped around real needs.</span>
              </h2>
              <p>
                Our intended professional technology services include web development, application
                development, AI chatbot integration, automation, UI/UX and cybersecurity. These are
                areas of intended focus; availability and scope will be confirmed before any service
                is represented as currently offered.
              </p>
            </div>
            <div
              className="premium-principles premium-service-list"
              role="list"
              aria-label="Intended service areas"
            >
              {[
                "Web development",
                "Application development",
                "AI chatbot integration",
                "Automation",
                "UI/UX",
                "Cybersecurity",
              ].map((service, index) => (
                <article key={service} role="listitem">
                  <span className="premium-principle-icon" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                  <div>
                    <h3>{service}</h3>
                  </div>
                  <span className="premium-principle-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="premium-contact premium-section" aria-labelledby="contact-heading">
        <div className="premium-container premium-contact-inner">
          <div>
            <span className="premium-eyebrow">
              <span />
              The next conversation
            </span>
            <h2 id="contact-heading">
              Good things begin
              <br />
              with a <span>conversation.</span>
            </h2>
          </div>
          <div className="premium-contact-copy">
            <p>
              Explore the six official SULTANIX product brands, or contact us about the company and
              its intended areas of work.
            </p>
            <div className="premium-contact-actions">
              <Link to="/products" className="premium-button premium-button-navy">
                Explore products <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link to="/contact" className="premium-link">
                Contact SULTANIX <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
