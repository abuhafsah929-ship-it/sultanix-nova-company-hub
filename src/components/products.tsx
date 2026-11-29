import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

import { ProductIcon } from "@/components/site";
import { allProducts, officialProducts, PRODUCT_STATUS_LABEL } from "@/lib/products";
import "@/styles/products.css";

type Product = (typeof allProducts)[number];

function ProductStatus({ id, label = PRODUCT_STATUS_LABEL }: { id?: string; label?: string }) {
  return (
    <span
      className={`products-status ${label === "Planned" ? "products-status-planned" : ""} ${label === "Foundation Preview" ? "products-status-preview" : ""}`}
      id={id}
    >
      <span aria-hidden="true" />
      {label}
    </span>
  );
}

export function ProductsPage() {
  return (
    <main className="products-page products-catalog-page">
      <header className="products-intro">
        <div className="products-shell">
          <p className="products-eyebrow">
            <span aria-hidden="true" />
            The SULTANIX portfolio
          </p>
          <h1>Six product brands. One connected vision.</h1>
          <p className="products-lead">
            Discover the planned capabilities across SULTANIX Business, Assist, Edu, Secure,
            Intelligence and AI Studio.
          </p>
        </div>
      </header>

      <section
        className="products-directory products-shell"
        aria-labelledby="official-products-title"
      >
        <div className="products-directory-heading">
          <div>
            <p className="products-section-index">01 / OFFICIAL PRODUCT BRANDS</p>
            <h2 id="official-products-title">Built for what comes next.</h2>
          </div>
          <p>Six focused directions across one technology company.</p>
        </div>

        <div className="products-grid products-official-grid">
          {officialProducts.map((product, index) => (
            <article
              className="products-card products-official-card"
              key={product.slug}
              aria-labelledby={`official-${product.slug}-name`}
            >
              <div className="products-card-top">
                <span className="products-card-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="products-card-icon" data-product-icon={product.icon}>
                  <ProductIcon icon={product.icon} />
                </span>
              </div>
              <div className="products-card-copy">
                <p className="products-card-category">SULTANIX PRODUCT BRAND</p>
                <h3 id={`official-${product.slug}-name`}>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <div className="products-card-action products-official-card-action">
                <ProductStatus label={product.status} />
                {product.slug === "ai-studio" ? (
                  <Link
                    to="/apps/ai-studio"
                    search={{ lang: "en" }}
                    className="products-preview-link"
                  >
                    Open foundation preview <ArrowRight aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="products-coming-soon">Details coming soon</span>
                )}
              </div>
            </article>
          ))}
        </div>

        <aside className="products-note" aria-label="Product availability">
          <span className="products-eyebrow">
            <span aria-hidden="true" />
            Product availability
          </span>
          <p>
            Planned capabilities are not a statement that every feature is available today. The five
            planned products are not presented as launched. AI Studio is a foundation preview; live
            AI and production services are not available in this preview.
          </p>
        </aside>
      </section>
    </main>
  );
}

export function ProductDetailPage({ product }: { product: Product }) {
  const isOfficialProduct = officialProducts.some((official) => official.slug === product.slug);
  const relatedProducts = allProducts.filter(
    (other) => other.category === product.category && other.slug !== product.slug,
  );

  return (
    <main className="products-page products-detail-page">
      <nav aria-label="Breadcrumb" className="products-breadcrumbs products-shell">
        <ol>
          <li>
            <Link to="/" activeOptions={{ exact: true }}>
              Home
            </Link>
          </li>
          <li>
            <ChevronRight aria-hidden="true" />
            <Link to="/products" activeOptions={{ exact: true }}>
              Products
            </Link>
          </li>
          <li>
            <ChevronRight aria-hidden="true" />
            <Link to="/products" activeOptions={{ exact: true }}>
              {product.category}
            </Link>
          </li>
          <li>
            <ChevronRight aria-hidden="true" />
            <span aria-current="page">{product.name}</span>
          </li>
        </ol>
      </nav>

      <aside className="products-note products-shell" aria-label="Legacy product notice">
        <span className="products-eyebrow">
          <span aria-hidden="true" />
          Legacy product page
        </span>
        <p>
          {isOfficialProduct ? (
            <>
              This is a legacy product detail page. See the official{" "}
              <Link to="/products">Products page</Link> for current catalogue information.
            </>
          ) : (
            <>
              This is a legacy product page. {product.name} is not part of SULTANIX’s current
              official six-product catalogue. View the official catalogue on our{" "}
              <Link to="/products">Products page</Link>.
            </>
          )}
        </p>
      </aside>

      <header className="products-detail-hero">
        <div className="products-shell">
          <div className="products-detail-identity">
            <span className="products-detail-icon" data-product-icon={product.icon}>
              <ProductIcon icon={product.icon} />
            </span>
            <div className="products-detail-title">
              <p className="products-eyebrow">
                <span aria-hidden="true" />
                {product.category}
              </p>
              <h1>{product.name}</h1>
              <ProductStatus />
              <p className="products-lead">{product.description}</p>
            </div>
          </div>
          <Link to="/products" activeOptions={{ exact: true }} className="products-return-link">
            <ArrowLeft aria-hidden="true" />
            Return to {product.category}
          </Link>
        </div>
      </header>

      <section
        className="products-information products-shell"
        aria-labelledby="product-information-title"
      >
        <p className="products-eyebrow">
          <span aria-hidden="true" />
          Portfolio information
        </p>
        <div>
          <h2 id="product-information-title">A product of SULTANIX TECHNOLOGIES LTD.</h2>
          <p>Official product information and a verified destination are awaiting confirmation.</p>
          <Link to="/products" activeOptions={{ exact: true }} className="products-text-link">
            Explore all products <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section
          className="products-related products-shell"
          aria-labelledby="related-products-title"
        >
          <div className="products-related-heading">
            <div>
              <p className="products-eyebrow">
                <span aria-hidden="true" />
                Related products
              </p>
              <h2 id="related-products-title">More in {product.category}</h2>
            </div>
            <Link to="/products" activeOptions={{ exact: true }} className="products-text-link">
              View category <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="products-related-grid">
            {relatedProducts.map((related) => (
              <li key={related.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: related.slug }}
                  className="products-related-card"
                  aria-labelledby={`related-${related.slug}-name`}
                >
                  <span className="products-card-icon">
                    <ProductIcon icon={related.icon} />
                  </span>
                  <div className="products-related-copy">
                    <h3 id={`related-${related.slug}-name`}>{related.name}</h3>
                    <span>View product overview</span>
                  </div>
                  <ArrowRight className="products-related-arrow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
