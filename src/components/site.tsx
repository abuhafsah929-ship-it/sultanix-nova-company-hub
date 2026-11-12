import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChefHat,
  Command,
  GraduationCap,
  LibraryBig,
  Menu,
  Radio,
  Settings2,
  Sparkles,
  Sprout,
  Store,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { allProducts } from "@/lib/products";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "About us", to: "/about" as const },
  { label: "Products", to: "/products" as const },
  { label: "Technology & solutions", to: "/technology" as const },
  { label: "Innovation", to: "/innovation" as const },
];

const productIcons: Record<string, LucideIcon> = {
  studio: Sparkles,
  chef: ChefHat,
  automation: Workflow,
  connect: Radio,
  solutions: Blocks,
  business: BriefcaseBusiness,
  services: Settings2,
  market: Store,
  learning: GraduationCap,
  library: LibraryBig,
  jobs: BriefcaseBusiness,
  agro: Sprout,
  properties: Building2,
  mobility: ArrowRight,
  events: CalendarDays,
};

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" aria-label="SULTANIX Technologies home" className="brand-mark">
      <span className="brand-symbol" aria-hidden="true">
        <span>S</span>
        <span>X</span>
      </span>
      <span className="brand-lockup">
        <span className={inverse ? "brand-name brand-name-inverse" : "brand-name"}>SULTANIX</span>
        <span className={inverse ? "brand-subtitle brand-subtitle-inverse" : "brand-subtitle"}>
          TECHNOLOGIES LTD
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <BrandMark />
        <nav aria-label="Main navigation" className="desktop-navigation">
          {navigation.map((item) => (
            <Link key={item.label} to={item.to} className="navigation-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild className="header-contact">
          <Link to="/contact">
            Get in touch <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="mobile-navigation-link"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="mobile-navigation-link">
            Contact us <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <BrandMark inverse />
          <p>Building what comes next through thoughtful technology and digital products.</p>
        </div>
        <div className="footer-link-group">
          <span className="footer-label">Company</span>
          <Link to="/about">About us</Link>
          <Link to="/innovation">Innovation</Link>
          <Link to="/contact">Contact us</Link>
        </div>
        <div className="footer-link-group">
          <span className="footer-label">Explore</span>
          <Link to="/products">Our products</Link>
          <Link to="/technology">Technology & solutions</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SULTANIX TECHNOLOGIES LTD</span>
        <span>Technology, thoughtfully built.</span>
      </div>
    </footer>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
}) {
  return (
    <div className={dark ? "section-intro section-intro-dark" : "section-intro"}>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

type Product = (typeof allProducts)[number];

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  const Icon = productIcons[product.icon] ?? Command;

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className={featured ? "product-card product-card-featured" : "product-card"}
    >
      <span className="product-card-top">
        <span className="product-icon"><Icon aria-hidden="true" /></span>
        <span className="product-status"><span /> Status to be confirmed</span>
      </span>
      <span className="product-card-copy">
        <span className="product-category-label">{product.category}</span>
        <span className="product-card-name">{product.name}</span>
        <span className="product-card-description">{product.description}</span>
      </span>
      <span className="product-card-action" aria-label={`View ${product.name}`}>
        <ArrowUpRight aria-hidden="true" />
      </span>
    </Link>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-heading-band">
      <div className="page-heading-inner">
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <ArrowDown className="page-heading-arrow" aria-hidden="true" />
    </section>
  );
}

export function TextLink({ to, children }: { to: "/products" | "/about" | "/contact"; children: string }) {
  return (
    <Link to={to} className="text-link">
      {children}<ArrowDownRight aria-hidden="true" />
    </Link>
  );
}