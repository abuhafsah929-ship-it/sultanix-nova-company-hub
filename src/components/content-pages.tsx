import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Cpu, Layers3, Lightbulb, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, ProductCard, SectionIntro, TextLink } from "@/components/site";
import { productCategories } from "@/lib/products";
import { BrandLogo } from "@/components/brand";

export function ProductsPage() {
  return (
    <main>
      <PageHeading eyebrow="Our products" title="One ecosystem. Many possibilities." description="Explore the products and digital ventures taking shape under SULTANIX TECHNOLOGIES LTD." />
      <div className="portfolio-content">
        <div className="portfolio-note"><span className="eyebrow"><span className="eyebrow-dot" />Portfolio information</span><p>Product availability and launch status have not yet been confirmed. No external destinations are listed until official links are provided.</p></div>
        {productCategories.map((category, categoryIndex) => (
          <section className="product-category-section" key={category.name}>
            <div className="product-category-heading"><span className="section-index">{String(categoryIndex + 1).padStart(2, "0")} / PORTFOLIO</span><div><h2>{category.name}</h2><p>{category.introduction}</p></div></div>
            <div className="product-category-grid">{category.products.map((product) => <ProductCard key={product.slug} product={{ ...product, category: category.name }} />)}</div>
          </section>
        ))}
      </div>
    </main>
  );
}

export function ProductDetailPage({ product }: { product: (typeof productCategories)[number]["products"][number] & { category: string } }) {
  return (
    <main>
      <PageHeading eyebrow={product.category} title={product.name} description={product.description} />
      <section className="product-detail-content section-padding">
        <div className="product-detail-aside"><span className="section-index">SULTANIX DIGITAL ECOSYSTEM</span><span className="detail-glyph"><Sparkles aria-hidden="true" /></span></div>
        <div className="product-detail-copy">
          <span className="product-status detail-status"><span /> Launch status to be confirmed</span>
          <h2>A product of<br />SULTANIX TECHNOLOGIES LTD.</h2>
          <p>{product.description} This dedicated product page is ready for official product information and a verified destination when available.</p>
          <p>No launch status or live application link has been supplied, so this page does not describe the product as available.</p>
          <Button asChild variant="outline"><Link to="/products">Explore all products <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </main>
  );
}

export function AboutPage() {
  return (
    <main>
      <PageHeading eyebrow="About SULTANIX" title="One company. A wider horizon." description="SULTANIX TECHNOLOGIES LTD is an ambitious technology company building digital products, AI-powered applications, software solutions and technology services." />
      <section className="about-manifesto section-padding">
        <div className="manifesto-side"><span className="section-index">THE PARENT COMPANY</span><BrandLogo className="manifesto-logo" /></div>
        <div className="manifesto-copy"><span className="eyebrow"><span className="eyebrow-dot" />Our company</span><h2>Independent thinking.<br /><span>Connected possibilities.</span></h2><p>SULTANIX is the parent company and master brand for a growing portfolio of products and ventures. Every offering belongs to one unified digital ecosystem, shaped by a shared commitment to technology and new ideas.</p><TextLink to="/products">Explore the ecosystem</TextLink></div>
      </section>
      <section className="about-dark-section section-padding"><SectionIntro eyebrow="Our point of view" title="Build with purpose. Think beyond today." description="A clear direction for building technology that can grow with the people and possibilities it serves." dark /><div className="principle-grid"><article><span>01</span><h3>Curiosity first</h3><p>Approach emerging technology as an opportunity to ask better questions and explore new possibilities.</p></article><article><span>02</span><h3>Connected by design</h3><p>Bring products and ventures together under a consistent, recognizable parent brand.</p></article><article><span>03</span><h3>Ready to grow</h3><p>Make room for new ideas and future products within one evolving technology ecosystem.</p></article></div></section>
    </main>
  );
}

export function TechnologyPage() {
  return (
    <main>
      <PageHeading eyebrow="Technology & solutions" title="Digital foundations. New possibilities." description="SULTANIX is focused on innovative digital products, AI-powered applications, software solutions and technology services." />
      <section className="technology-overview section-padding"><SectionIntro eyebrow="Our focus" title="Technology across a connected portfolio." description="Different ideas, different domains, one company building toward a more connected digital future." /><div className="technology-grid"><article><span className="technology-icon"><Cpu aria-hidden="true" /></span><span className="section-index">01 / ARTIFICIAL INTELLIGENCE</span><h3>AI-powered applications</h3><p>Exploring AI-led products and applications across the SULTANIX portfolio.</p></article><article><span className="technology-icon"><Layers3 aria-hidden="true" /></span><span className="section-index">02 / DIGITAL PRODUCTS</span><h3>Software & products</h3><p>Building a portfolio of digital products, applications and software solutions.</p></article><article><span className="technology-icon"><Compass aria-hidden="true" /></span><span className="section-index">03 / TECHNOLOGY SERVICES</span><h3>Ideas into solutions</h3><p>Technology services that support the company’s evolving digital direction.</p></article></div><div className="technology-cta"><span>Discover the products shaping our ecosystem.</span><TextLink to="/products">See our products</TextLink></div></section>
    </main>
  );
}

export function InnovationPage() {
  return (
    <main>
      <PageHeading eyebrow="Innovation" title="A portfolio built for possibility." description="Innovation at SULTANIX means exploring new ideas, developing digital products and making room for what comes next." />
      <section className="innovation-feature section-padding"><div className="innovation-visual"><div className="innovation-visual-lines" /><div className="innovation-emblem"><Lightbulb aria-hidden="true" /></div><span className="innovation-visual-label">EXPLORE · CREATE · EVOLVE</span></div><div className="innovation-copy"><span className="eyebrow"><span className="eyebrow-dot" />A continuing pursuit</span><h2>Innovation is not one product. It is a way forward.</h2><p>Across artificial intelligence, software, education and emerging digital ventures, SULTANIX is building a portfolio with room for ideas to grow.</p><p>Each product represents a distinct possibility within one connected company. The portfolio will evolve as official products and launch information are confirmed.</p><TextLink to="/products">Explore the portfolio</TextLink></div></section>
      <section className="innovation-quote"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />The SULTANIX outlook</span><p>“The future belongs to those who keep <span>building toward it.</span>”</p><span className="quote-attribution">SULTANIX TECHNOLOGIES LTD</span></section>
    </main>
  );
}

export function ContactPage() {
  return (
    <main>
      <PageHeading eyebrow="Contact us" title="Start a conversation." description="Interested in SULTANIX, our growing portfolio or a potential collaboration? We welcome your inquiry." />
      <section className="contact-content section-padding"><div className="contact-aside"><span className="section-index">SULTANIX TECHNOLOGIES LTD</span><span className="contact-symbol"><ArrowUpRight aria-hidden="true" /></span></div><div className="contact-copy"><span className="eyebrow"><span className="eyebrow-dot" />Get in touch</span><h2>Let’s talk about<br />what’s possible.</h2><p>For product enquiries, business opportunities or general questions, contact details will be added here when the official company channels are provided.</p><div className="contact-footnote"><span className="contact-footnote-line" /><span>Official contact details have not been supplied yet.</span></div><Button asChild variant="outline"><Link to="/products">Explore our products <ArrowUpRight aria-hidden="true" /></Link></Button></div></section>
    </main>
  );
}