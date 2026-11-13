import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  GraduationCap,
  Layers3,
  Orbit,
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
          "Discover the SULTANIX digital ecosystem: AI-powered products, software solutions, and technology ventures built for what comes next.",
      },
      {
        property: "og:title",
        content: "SULTANIX TECHNOLOGIES LTD | Technology for what comes next",
      },
      {
        property: "og:description",
        content:
          "A growing digital ecosystem of AI-powered products, software solutions, and technology ventures.",
      },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const focusAreas = [
  { label: "AI & technology", Icon: Cpu },
  { label: "Business & digital", Icon: Layers3 },
  { label: "Education & knowledge", Icon: GraduationCap },
  { label: "Digital ventures", Icon: Orbit },
];

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState(0);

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
              One company. An evolving ecosystem of digital products, AI-powered applications and
              ventures. This is SULTANIX.
            </p>
            <div className="premium-hero-actions">
              <Link to="/products" className="premium-button premium-button-gold">
                Explore our ecosystem <ArrowUpRight aria-hidden="true" />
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

      <div className="premium-focus-strip" aria-label="Explore our areas of focus">
        <div className="premium-container">
          {focusAreas.map(({ label, Icon }, index) => (
            <a key={label} href="#ecosystem" onClick={() => setSelectedCategory(index)}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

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
              Independent by nature.
              <br />
              <span>Connected by vision.</span>
            </h2>
            <div className="premium-company-detail">
              <p>
                SULTANIX TECHNOLOGIES LTD is the parent company behind a growing portfolio of
                digital products and ventures. Different ideas, brought together by one identity and
                a shared curiosity for what comes next.
              </p>
              <Link to="/about" className="premium-link">
                Get to know SULTANIX <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <HomePortfolio selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

      <section
        className="premium-perspective premium-section"
        aria-labelledby="perspective-heading"
      >
        <div className="premium-container">
          <div className="premium-perspective-top">
            <span className="premium-eyebrow premium-eyebrow-light">
              <span />
              Our perspective
            </span>
            <span className="premium-section-number" aria-hidden="true">
              03 / LOOKING FORWARD
            </span>
          </div>
          <div className="premium-perspective-grid">
            <div>
              <h2 id="perspective-heading">
                Not just more ideas.
                <br />
                <span>More possibility.</span>
              </h2>
              <p>
                From artificial intelligence and software to education and emerging digital
                ventures, we see technology as a space for ideas to grow. Our portfolio brings those
                explorations into one connected ecosystem.
              </p>
              <Link to="/technology" className="premium-link premium-link-light">
                Explore our technology focus <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <div className="premium-principles">
              <article>
                <span className="premium-principle-icon">
                  <Compass aria-hidden="true" />
                </span>
                <div>
                  <h3>Think independently.</h3>
                  <p>Stay curious. Make room for a different perspective.</p>
                </div>
                <span className="premium-principle-index" aria-hidden="true">
                  01
                </span>
              </article>
              <article>
                <span className="premium-principle-icon">
                  <Layers3 aria-hidden="true" />
                </span>
                <div>
                  <h3>Build connections.</h3>
                  <p>Bring distinct products and ideas under one identity.</p>
                </div>
                <span className="premium-principle-index" aria-hidden="true">
                  02
                </span>
              </article>
              <article>
                <span className="premium-principle-icon">
                  <Orbit aria-hidden="true" />
                </span>
                <div>
                  <h3>Leave space for next.</h3>
                  <p>Let the ecosystem evolve as new possibilities take shape.</p>
                </div>
                <span className="premium-principle-index" aria-hidden="true">
                  03
                </span>
              </article>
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
              A product question, a business inquiry or a new possibility. Let’s start with a
              conversation.
            </p>
            <Link to="/contact" className="premium-button premium-button-navy">
              Let’s talk <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
