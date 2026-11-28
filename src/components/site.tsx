import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BrainCircuit,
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
  ShieldCheck,
  Sparkles,
  Sprout,
  Store,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLockup, BrandLogo } from "@/components/brand";
import { PRODUCT_STATUS_LABEL, type allProducts } from "@/lib/products";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "About us", to: "/about" as const },
  { label: "Products", to: "/products" as const },
  { label: "Technology", to: "/technology" as const },
  { label: "Innovation", to: "/innovation" as const },
];

const productIcons: Record<string, LucideIcon> = {
  studio: Sparkles,
  secure: ShieldCheck,
  intelligence: BrainCircuit,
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

export function BrandMark({
  inverse = false,
  stacked = false,
}: {
  inverse?: boolean;
  stacked?: boolean;
}) {
  const tone = inverse ? "dark" : "light";
  return (
    <Link
      to="/"
      aria-label="SULTANIX TECHNOLOGIES LTD home"
      className={stacked ? "brand-mark brand-mark-stacked" : "brand-mark"}
    >
      {stacked ? <BrandLogo tone={tone} /> : <BrandLockup tone={tone} />}
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useRouterState({ select: (state) => state.location });
  const isHome = location.pathname === "/";

  useEffect(() => {
    setMenuOpen(false);
  }, [location.href, location.state.__TSR_key]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1025px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [menuOpen]);

  return (
    <>
      {isHome && (
        <a href="#main-content" className="premium-skip-link">
          Skip to content
        </a>
      )}
      <header className={isHome ? "site-header site-header-home" : "site-header"}>
        <div className="site-header-inner">
          <BrandMark inverse={isHome} />
          <nav aria-label="Main navigation" className="desktop-navigation">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ "aria-current": "page" }}
                className="navigation-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button asChild className="header-contact">
            <Link to="/contact">
              Let’s talk <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="mobile-menu-toggle"
              >
                <Menu aria-hidden="true" />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="mobile-menu-backdrop" />
              <Dialog.Content className="mobile-menu-dialog">
                <Dialog.Title className="sr-only">Explore SULTANIX</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Navigate the company, products and technology pages.
                </Dialog.Description>
                <div className="mobile-menu-dialog-top">
                  <BrandLockup tone="dark" />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="mobile-menu-close"
                      aria-label="Close navigation menu"
                    >
                      <X aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile navigation" className="mobile-menu-links">
                  {navigation.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      activeOptions={{ exact: item.to === "/" }}
                      activeProps={{ "aria-current": "page" }}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  ))}
                  <Link to="/contact" onClick={() => setMenuOpen(false)}>
                    Let’s talk <ArrowUpRight aria-hidden="true" />
                  </Link>
                </nav>
                <p className="mobile-menu-caption">
                  Independent thinking. Connected possibilities.
                </p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer premium-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <BrandMark inverse stacked />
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
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

type Product = (typeof allProducts)[number];

// Reuse the existing catalog icon mapping without changing shared card presentation.
export function ProductIcon({ icon }: { icon: string }) {
  const Icon = productIcons[icon] ?? Command;
  return <Icon aria-hidden="true" />;
}

export function ProductCard({
  product,
  featured = false,
}: {
  product: Product;
  featured?: boolean;
}) {
  const Icon = productIcons[product.icon] ?? Command;

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className={featured ? "product-card product-card-featured" : "product-card"}
    >
      <span className="product-card-top">
        <span className="product-icon">
          <Icon aria-hidden="true" />
        </span>
        <span className="product-status">
          <span /> {PRODUCT_STATUS_LABEL}
        </span>
      </span>
      {featured && (
        <span className="product-card-art" aria-hidden="true">
          <span />
          <span />
          <span />
          <Icon />
        </span>
      )}
      <span className="product-card-copy">
        <span className="product-category-label">{product.category}</span>
        <span className="product-card-name">{product.name}</span>
        <span className="product-card-description">{product.description}</span>
      </span>
      <span className="product-card-action" aria-label={`View ${product.name}`}>
        {featured && <span className="product-card-action-label">Explore product</span>}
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
        <span className="eyebrow">
          <span className="eyebrow-dot" />
          {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <ArrowDown className="page-heading-arrow" aria-hidden="true" />
    </section>
  );
}

export function TextLink({
  to,
  children,
}: {
  to: "/products" | "/about" | "/contact";
  children: string;
}) {
  return (
    <Link to={to} className="text-link">
      {children}
      <ArrowDownRight aria-hidden="true" />
    </Link>
  );
}
