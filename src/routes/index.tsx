import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Blocks, Cpu } from "lucide-react";
import campusImage from "@/assets/sultanix-technology-campus.webp";
import { Button } from "@/components/ui/button";
import { ProductCard, SectionIntro } from "@/components/site";
import { BrandEmblem } from "@/components/brand";
import { productCategories } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SULTANIX TECHNOLOGIES LTD | Technology for what comes next" },
      { name: "description", content: "Discover the SULTANIX digital ecosystem: AI-powered products, software solutions, and technology ventures built for what comes next." },
      { property: "og:title", content: "SULTANIX TECHNOLOGIES LTD | Technology for what comes next" },
      { property: "og:description", content: "A growing digital ecosystem of AI-powered products, software solutions, and technology ventures." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  const featuredProducts = productCategories[0].products.slice(0, 3).map((product) => ({
    ...product,
    category: productCategories[0].name,
  }));

  return (
    <main>
      <section className="home-hero">
        <img src={campusImage} alt="A contemporary data center and digital technology facility" className="home-hero-image" width={1536} height={1024} fetchPriority="high" />
        <div className="home-hero-shade" />
        <div className="hero-grid-mark" aria-hidden="true" />
        <div className="home-hero-content">
          <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />Independent technology company</span>
          <h1>Technology for<br />what comes <span>next.</span></h1>
          <p>SULTANIX builds a growing ecosystem of digital products, AI-powered applications and software solutions.</p>
          <div className="hero-actions">
            <Button asChild variant="gold" size="lg">
              <Link to="/products">Explore our products <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <Link to="/about">Discover SULTANIX</Link>
            </Button>
          </div>
        </div>
        <div className="hero-caption"><span>01</span><span>Building across the digital landscape</span><span className="caption-rule" /></div>
        <div className="hero-scroll"><span>Scroll to explore</span><ArrowRight aria-hidden="true" /></div>
      </section>

      <section className="home-intro section-padding">
        <div className="intro-aside"><span className="section-index">01 / WHO WE ARE</span><BrandEmblem className="intro-emblem" decorative /></div>
        <div className="intro-copy">
          <p className="intro-statement">One parent company.<br />A world of <span>possibilities.</span></p>
          <p className="intro-description">SULTANIX TECHNOLOGIES LTD is building a unified digital ecosystem across artificial intelligence, business solutions, education and emerging ventures.</p>
          <Link to="/about" className="text-link">Meet the company <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="ecosystem-section section-padding">
        <div className="section-heading-row">
          <SectionIntro eyebrow="The ecosystem" title="Built to move ideas forward." description="A growing portfolio of products and ventures, united under one parent company." />
          <Link to="/products" className="section-side-link">View all products <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="ecosystem-bento">
          <div className="ecosystem-feature">
            <div className="ecosystem-feature-orbit" aria-hidden="true"><span /><span /><span /><BrandEmblem tone="dark" className="orbit-emblem" decorative /></div>
            <span className="bento-label"><Cpu aria-hidden="true" /> AI & Technology</span>
            <div className="ecosystem-feature-copy">
              <h3>Ideas, meet<br />intelligence.</h3>
              <p>Exploring the next generation of AI products, connected tools and technology solutions.</p>
              <Link to="/products" className="bento-arrow" aria-label="Explore AI and technology products"><ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="ecosystem-side">
            <div className="ecosystem-tile ecosystem-tile-business">
              <span className="bento-label"><Blocks aria-hidden="true" /> Business & digital</span>
              <h3>Digital thinking.<br />Real-world focus.</h3>
              <Link to="/products" className="bento-arrow" aria-label="Explore business and digital products"><ArrowUpRight aria-hidden="true" /></Link>
            </div>
            <div className="ecosystem-tile ecosystem-tile-future">
              <span className="bento-label">A growing ecosystem</span>
              <h3>More ventures.<br />One vision.</h3>
              <Link to="/products" className="bento-arrow" aria-label="Discover the product ecosystem"><ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-products-section section-padding">
        <div className="section-heading-row">
          <SectionIntro eyebrow="Selected products" title="Meet the growing portfolio." description="Explore the ideas taking shape across the SULTANIX digital ecosystem." />
          <Link to="/products" className="section-side-link">All 15 products <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="featured-product-grid">
          {featuredProducts.map((product, index) => <ProductCard key={product.slug} product={product} featured={index === 0} />)}
        </div>
      </section>

      <section className="home-cta-section">
        <div className="cta-decoration" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="cta-copy">
          <span className="eyebrow eyebrow-light"><span className="eyebrow-dot" />SULTANIX TECHNOLOGIES LTD</span>
          <h2>Let’s build<br />what’s <span>next.</span></h2>
          <p>For business inquiries, product questions or collaboration opportunities, start a conversation with our team.</p>
          <Button asChild variant="gold" size="lg"><Link to="/contact">Contact our team <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
        <div className="cta-bottom-note"><span>Technology. Creativity. Possibility.</span><span>EST. SULTANIX</span></div>
      </section>
    </main>
  );
}