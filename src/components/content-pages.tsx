import { ArrowRight, Compass, Cpu, Layers3, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageHeading, ProductIcon, TextLink } from "@/components/site";
import { BrandLogo } from "@/components/brand";
import { officialProducts } from "@/lib/products";

export { ContactPage } from "@/components/contact-page";
export { ProductsPage, ProductDetailPage } from "@/components/products";

const aboutDivisions = [
  {
    number: "01",
    name: "Software Products",
    description:
      "We shape a portfolio of digital products around practical needs in business, education and productivity.",
    icon: Layers3,
  },
  {
    number: "02",
    name: "Digital Solutions",
    description:
      "Our focus is shaping digital experiences and connected systems around organisational needs. Specific offerings will be shared as they are confirmed.",
    icon: Compass,
  },
  {
    number: "03",
    name: "AI & Automation",
    description:
      "We explore AI and automation concepts for assistance, communication and workflows. Planned capabilities are not a claim of current availability.",
    icon: Sparkles,
  },
  {
    number: "04",
    name: "Cybersecurity",
    description:
      "Our planned focus includes cybersecurity assessments, website protection, monitoring and security awareness.",
    icon: ShieldCheck,
  },
];

const aboutValues = [
  {
    number: "01",
    name: "Useful by design",
    description:
      "Start with a meaningful need and the purpose a product or service is meant to serve.",
  },
  {
    number: "02",
    name: "People at the centre",
    description: "Make digital experiences clear and usable, with the people using them in mind.",
  },
  {
    number: "03",
    name: "Responsibility matters",
    description:
      "Consider security, care and thoughtful technology use throughout design and development.",
  },
  {
    number: "04",
    name: "Curiosity with direction",
    description: "Stay open to new ideas while keeping work connected to practical goals.",
  },
  {
    number: "05",
    name: "Built to evolve",
    description: "Make room for products and services to grow as needs and technology develop.",
  },
];

const aboutProductDescriptions: Record<string, string> = {
  business: "Planned business management, CRM, invoicing, inventory and operations.",
  assist: "Planned AI assistants, WhatsApp and website chatbots, customer support and automation.",
  edu: "Planned school management, student records, CBT, examinations and results.",
  secure:
    "Planned cybersecurity assessments, website protection, monitoring and security awareness.",
  intelligence: "Planned document processing, extraction, translation, summarisation and analysis.",
  "ai-studio":
    "A foundation preview toward planned AI chat, writing, design, image, video, research and productivity tools.",
};

export function AboutPage() {
  return (
    <main className="about-page">
      <PageHeading
        eyebrow="About SULTANIX"
        title="Technology with purpose. Possibility without borders."
        description="SULTANIX TECHNOLOGIES LTD is the parent technology company behind its product brands and professional technology services. Our four operating divisions bring together software products, digital solutions, AI and automation, and cybersecurity."
      />

      <section
        className="about-section about-who section-padding"
        aria-labelledby="about-who-title"
      >
        <div className="about-section-heading">
          <span className="about-index">01 / WHO WE ARE</span>
          <h2 id="about-who-title">One parent company. Focused technology brands.</h2>
        </div>
        <div className="about-who-grid">
          <div className="about-brand-panel">
            <BrandLogo className="about-brand-logo" />
            <span>SULTANIX TECHNOLOGIES LTD</span>
            <span>The parent technology company</span>
          </div>
          <div className="about-body-copy">
            <p>
              SULTANIX brings its product brands and professional technology services together under
              one parent company. Our work is organised across four divisions: Software Products,
              Digital Solutions, AI &amp; Automation, and Cybersecurity.
            </p>
            <p>
              We are shaping a portfolio for businesses and customers who need technology that is
              useful, considered and ready to evolve. Our products are at different stages: five are
              planned, and SULTANIX AI Studio is a foundation preview.
            </p>
          </div>
        </div>
      </section>

      <section
        className="about-section about-vision section-padding"
        aria-labelledby="about-vision-title"
      >
        <div className="about-section-heading">
          <span className="about-index">02 / OUR VISION</span>
          <h2 id="about-vision-title">
            To build an internationally recognised technology company.
          </h2>
        </div>
        <p className="about-statement-copy">
          We envision SULTANIX being recognised for thoughtful products and professional technology
          services that help people and businesses connect, operate and grow.
        </p>
        <span className="about-future-note">
          An ambition for the future—not a claim of current international reach.
        </span>
      </section>

      <section
        className="about-section about-mission section-padding"
        aria-labelledby="about-mission-title"
      >
        <div className="about-section-heading">
          <span className="about-index">03 / OUR MISSION</span>
          <h2 id="about-mission-title">Turn meaningful needs into useful technology.</h2>
        </div>
        <p className="about-mission-statement">
          We turn meaningful needs into useful technology—through responsible products and
          professional services built for lasting value.
        </p>
      </section>

      <section
        className="about-section about-divisions section-padding"
        aria-labelledby="about-divisions-title"
      >
        <div className="about-section-heading about-section-heading-wide">
          <div>
            <span className="about-index">04 / OUR OPERATING DIVISIONS</span>
            <h2 id="about-divisions-title">Four areas of focus. One connected company.</h2>
          </div>
          <p>Each division represents a distinct focus within the SULTANIX technology company.</p>
        </div>
        <div className="about-division-grid">
          {aboutDivisions.map(({ number, name, description, icon: Icon }) => (
            <article className="about-division-card" key={name}>
              <div className="about-card-top">
                <span>{number}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="about-section about-products section-padding"
        aria-labelledby="about-products-title"
      >
        <div className="about-section-heading about-section-heading-wide">
          <div>
            <span className="about-index">05 / OUR PRODUCT BRANDS</span>
            <h2 id="about-products-title">Six products taking shape.</h2>
          </div>
          <p>
            Planned capabilities describe product direction; they do not mean every product or
            feature is available today.
          </p>
        </div>
        <div className="about-product-grid">
          {officialProducts.map((product, index) => (
            <article
              className="about-product-card"
              key={product.slug}
              aria-labelledby={`about-product-${product.slug}-name`}
            >
              <div className="about-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <ProductIcon icon={product.icon} />
              </div>
              <h3 id={`about-product-${product.slug}-name`}>{product.name}</h3>
              <p>{aboutProductDescriptions[product.slug]}</p>
              <span
                className={`about-product-status ${product.status === "Foundation Preview" ? "about-product-status-preview" : ""}`}
              >
                <span aria-hidden="true" />
                {product.status}
              </span>
            </article>
          ))}
        </div>
        <p className="about-preview-disclosure">
          <strong>AI Studio Foundation Preview:</strong> The current preview is limited and does not
          provide live AI or production services. The broader capabilities listed above are planned.
        </p>
        <TextLink to="/products">Explore the official Products page</TextLink>
      </section>

      <section
        className="about-section about-values section-padding"
        aria-labelledby="about-values-title"
      >
        <div className="about-section-heading">
          <span className="about-index">06 / OUR PHILOSOPHY &amp; VALUES</span>
          <h2 id="about-values-title">How we want to build.</h2>
        </div>
        <div className="about-values-grid">
          {aboutValues.map(({ number, name, description }) => (
            <article className="about-value-card" key={name}>
              <span>{number}</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="about-section about-international section-padding"
        aria-labelledby="about-international-title"
      >
        <div className="about-section-heading">
          <span className="about-index">07 / OUR INTERNATIONAL AMBITION</span>
          <h2 id="about-international-title">Building toward a wider horizon.</h2>
        </div>
        <p className="about-statement-copy">
          Our ambition is to build an internationally recognised technology company and develop
          products and services with relevance across markets. We want to earn that recognition
          through useful technology, responsible practice and consistent quality.
        </p>
        <p className="about-future-note">
          This is a future direction—not a claim that SULTANIX currently operates internationally or
          serves customers in specific countries.
        </p>
        <TextLink to="/contact">Talk to SULTANIX</TextLink>
      </section>
    </main>
  );
}

export function TechnologyPage() {
  const technologyApproach = [
    {
      number: "01",
      title: "Purpose before features",
      description: "Start with a meaningful need and let its purpose guide product decisions.",
      icon: Compass,
    },
    {
      number: "02",
      title: "Practical by design",
      description:
        "Shape digital work around people and organisational needs, not technology for its own sake.",
      icon: Layers3,
    },
    {
      number: "03",
      title: "Explore with care",
      description:
        "Consider intended use, limitations and responsibility when exploring AI and automation.",
      icon: Sparkles,
    },
    {
      number: "04",
      title: "Trust matters",
      description: "Treat privacy and security as important considerations in technology planning.",
      icon: ShieldCheck,
    },
    {
      number: "05",
      title: "Designed to evolve",
      description: "Aim for maintainable technology that can adapt as needs change.",
      icon: Cpu,
    },
  ];
  const technologyDivisions = [
    {
      number: "01",
      name: "Software Products",
      description:
        "Shapes a portfolio of digital products around practical needs in business, education and productivity.",
      icon: Layers3,
    },
    {
      number: "02",
      name: "Digital Solutions",
      description:
        "Focuses on digital experiences and connected systems shaped around organisational needs; specific offerings will be shared as confirmed.",
      icon: Compass,
    },
    {
      number: "03",
      name: "AI & Automation",
      description:
        "Explores concepts for assistance, communication and workflows. Planned capabilities are not a claim of current availability.",
      icon: Sparkles,
    },
    {
      number: "04",
      name: "Cybersecurity",
      description:
        "A planned focus that includes cybersecurity assessments, website protection, monitoring and security awareness.",
      icon: ShieldCheck,
    },
  ];
  const responsiblePrinciples = [
    "Security-conscious development",
    "Privacy and responsible data handling",
    "Responsible AI",
    "Reliability and maintainability",
    "Accessibility and usability",
  ];

  return (
    <main className="technology-page">
      <PageHeading
        eyebrow="Technology & solutions"
        title="Technology with purpose. Built to evolve."
        description="SULTANIX TECHNOLOGIES LTD is the parent technology company building purposeful software products and shaping professional technology services. Product capabilities and service availability are at different stages; a stated area of focus is not a claim that it is currently available."
      />

      <section
        className="technology-approach section-padding"
        aria-labelledby="technology-approach-title"
      >
        <div className="section-intro">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Technology Approach
          </span>
          <h2 id="technology-approach-title">Start with purpose. Build for what matters.</h2>
          <p>
            Our technology direction is guided by practical needs, thoughtful development and room
            to grow. These are principles and areas of focus—not a promise that every capability is
            already operational.
          </p>
        </div>
        <div className="technology-grid technology-approach-grid">
          {technologyApproach.map(({ number, title, description, icon: Icon }) => (
            <article key={number}>
              <span className="technology-icon">
                <Icon aria-hidden="true" />
              </span>
              <span className="section-index">{number} / APPROACH PRINCIPLE</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="technology-divisions section-padding"
        aria-labelledby="technology-divisions-title"
      >
        <div className="section-intro">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Official organisational structure
          </span>
          <h2 id="technology-divisions-title">Four operating divisions. One connected company.</h2>
          <p>
            These four divisions describe how SULTANIX organises its technology focus; they are
            distinct from the principles that guide our approach.
          </p>
        </div>
        <div className="technology-grid technology-division-grid">
          {technologyDivisions.map(({ number, name, description, icon: Icon }) => (
            <article key={name}>
              <span className="technology-icon">
                <Icon aria-hidden="true" />
              </span>
              <span className="section-index">{number} / OPERATING DIVISION</span>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="technology-products section-padding"
        aria-labelledby="technology-products-title"
      >
        <div className="section-intro">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Official product brands
          </span>
          <h2 id="technology-products-title">Six products taking shape.</h2>
          <p>
            These are the six official SULTANIX products. Planned capabilities describe product
            direction, not general availability.
          </p>
        </div>
        <div className="technology-products-grid">
          {officialProducts.map((product) => (
            <Link
              key={product.slug}
              to="/products"
              className="technology-product-card"
              aria-label={`${product.name}, ${product.status}. More information on the Products page`}
            >
              <span className="technology-product-top">
                <span className="technology-icon">
                  <ProductIcon icon={product.icon} />
                </span>
                <span
                  className={`technology-product-status ${product.status === "Foundation Preview" ? "technology-product-status-preview" : ""}`}
                >
                  {product.status}
                </span>
              </span>
              <span className="technology-product-name">{product.name}</span>
              <span className="technology-product-description">{product.description}</span>
              <span className="technology-product-link">
                More on Products <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <p className="technology-preview-disclosure">
          <strong>SULTANIX AI Studio Foundation Preview:</strong> The current foundation preview is
          limited and does not provide live AI or production services. Broader capabilities are
          planned.
        </p>
        <TextLink to="/products">Explore all official products</TextLink>
      </section>

      <section
        className="technology-responsible section-padding"
        aria-labelledby="technology-responsible-title"
      >
        <div className="section-intro section-intro-dark">
          <span className="eyebrow eyebrow-light">
            <span className="eyebrow-dot" />
            Development principles
          </span>
          <h2 id="technology-responsible-title">Technology should earn trust.</h2>
          <p>
            These principles describe how we want to approach future products and services. They are
            not certifications, audited results or claims of completed capability.
          </p>
        </div>
        <div className="technology-responsible-grid">
          {responsiblePrinciples.map((principle, index) => (
            <article key={principle}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{principle}</h3>
            </article>
          ))}
        </div>
      </section>

      <section
        className="technology-closing section-padding"
        aria-labelledby="technology-closing-title"
      >
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            The next step
          </span>
          <h2 id="technology-closing-title">Explore what we’re building toward.</h2>
          <p>
            Learn more about the six official SULTANIX product brands, or contact us about the
            company and its intended areas of work.
          </p>
        </div>
        <div className="technology-closing-actions">
          <TextLink to="/products">Explore our products</TextLink>
          <TextLink to="/contact">Contact SULTANIX</TextLink>
        </div>
      </section>
    </main>
  );
}

export function InnovationPage() {
  const innovationDivisions = [
    {
      name: "Software Products",
      description:
        "Shapes a portfolio of digital products around practical needs in business, education and productivity.",
      icon: Layers3,
    },
    {
      name: "Digital Solutions",
      description:
        "Focuses on digital experiences and connected systems around organisational needs. Specific offerings will be shared as confirmed.",
      icon: Compass,
    },
    {
      name: "AI & Automation",
      description:
        "Explores concepts for assistance, communication and workflows; planned capabilities are not a claim of current availability.",
      icon: Sparkles,
    },
    {
      name: "Cybersecurity",
      description:
        "A planned focus that includes cybersecurity assessments, website protection, monitoring and security awareness.",
      icon: ShieldCheck,
    },
  ];

  return (
    <main className="innovation-page">
      <PageHeading
        eyebrow="Innovation"
        title="Ideas with purpose. Building toward what’s next."
        description="SULTANIX TECHNOLOGIES LTD is the parent technology company shaping six official product brands and a future direction for professional technology services. Our innovation begins with meaningful needs; products are at different stages, with five Planned and AI Studio in Foundation Preview."
      />

      <section
        className="innovation-feature section-padding"
        aria-labelledby="innovation-at-sultanix-title"
      >
        <div className="innovation-visual" aria-hidden="true">
          <div className="innovation-visual-lines" />
          <div className="innovation-emblem">
            <Lightbulb />
          </div>
          <span className="innovation-visual-label">EXPLORE · CREATE · EVOLVE</span>
        </div>
        <div className="innovation-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Innovation at SULTANIX
          </span>
          <h2 id="innovation-at-sultanix-title">
            Innovation is a direction, not a claim of readiness.
          </h2>
          <p>
            We explore meaningful needs and shape ideas toward purposeful digital products and
            professional technology services. Each possibility has its own stage; an area of focus
            does not mean a finished or currently available offering.
          </p>
          <p>
            Our product portfolio includes five planned products and a limited AI Studio Foundation
            Preview. The preview does not provide live AI or production services.
          </p>
        </div>
      </section>

      <section
        className="innovation-divisions section-padding"
        aria-labelledby="innovation-divisions-title"
      >
        <div className="section-intro">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Official organisational structure
          </span>
          <h2 id="innovation-divisions-title">Innovation across four operating divisions.</h2>
          <p>These four official divisions describe how SULTANIX organises its technology focus.</p>
        </div>
        <div className="innovation-divisions-grid">
          {innovationDivisions.map(({ name, description, icon: Icon }, index) => (
            <article key={name}>
              <div className="innovation-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="innovation-products section-padding"
        aria-labelledby="innovation-products-title"
      >
        <div className="section-intro">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            The official portfolio
          </span>
          <h2 id="innovation-products-title">Six official product brands</h2>
          <p>
            Product status is shown clearly; planned capabilities are not a claim of general
            availability.
          </p>
        </div>
        <div className="innovation-products-grid">
          {officialProducts.map((product) => (
            <Link
              key={product.slug}
              to="/products"
              className="innovation-product-card"
              aria-label={`${product.name}, ${product.status}. More information on the Products page`}
            >
              <span className="innovation-product-top">
                <span className="technology-icon">
                  <ProductIcon icon={product.icon} />
                </span>
                <span
                  className={`innovation-product-status ${product.status === "Foundation Preview" ? "innovation-product-status-preview" : ""}`}
                >
                  {product.status}
                </span>
              </span>
              <span className="innovation-product-name">{product.name}</span>
              <span className="innovation-product-description">{product.description}</span>
              <span className="innovation-product-more">
                More on Products <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <p className="innovation-preview-disclosure">
          <strong>SULTANIX AI Studio Foundation Preview:</strong> The current foundation preview is
          limited and does not provide live AI or production services. Broader capabilities are
          planned.
        </p>
        <TextLink to="/products">Explore all official products</TextLink>
      </section>

      <section
        className="innovation-future section-padding"
        aria-labelledby="innovation-future-title"
      >
        <span className="eyebrow eyebrow-light">
          <span className="eyebrow-dot" />
          Future international direction
        </span>
        <h2 id="innovation-future-title">Building toward a wider horizon.</h2>
        <p>
          Our ambition is to build an internationally recognised technology company. This is a
          future direction—not a claim that SULTANIX currently operates internationally or serves
          customers in specific countries.
        </p>
      </section>

      <section
        className="innovation-closing section-padding"
        aria-labelledby="innovation-closing-title"
      >
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            The next step
          </span>
          <h2 id="innovation-closing-title">Explore what’s possible.</h2>
          <p>
            Learn more about the six official product brands or contact SULTANIX about the company
            and its intended areas of work.
          </p>
        </div>
        <div className="innovation-closing-actions">
          <TextLink to="/products">Explore our products</TextLink>
          <TextLink to="/contact">Contact SULTANIX</TextLink>
        </div>
      </section>
    </main>
  );
}
