import { useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

import { ProductIcon } from "@/components/site";
import { allProducts, PRODUCT_STATUS_LABEL, productCategories } from "@/lib/products";
import "@/styles/products.css";

type Product = (typeof allProducts)[number];

function categoryId(name: string) {
  return `category-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

function productCount(count: number) {
  return `${count} ${count === 1 ? "product" : "products"}`;
}

function ProductStatus({ id }: { id?: string }) {
  return (
    <span className="products-status" id={id}>
      <span aria-hidden="true" />
      {PRODUCT_STATUS_LABEL}
    </span>
  );
}

function CatalogCard({ product }: { product: Product }) {
  const titleId = `product-${product.slug}-name`;
  const descriptionId = `product-${product.slug}-description`;
  const statusId = `product-${product.slug}-status`;

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="products-card"
      aria-labelledby={titleId}
      aria-describedby={`${descriptionId} ${statusId}`}
    >
      <span className="products-card-top">
        <span className="products-card-icon" data-product-icon={product.icon}>
          <ProductIcon icon={product.icon} />
        </span>
        <ProductStatus id={statusId} />
      </span>
      <div className="products-card-copy">
        <span className="products-card-category">{product.category}</span>
        <h3 id={titleId}>{product.name}</h3>
        <p id={descriptionId}>{product.description}</p>
      </div>
      <span className="products-card-action">
        View product overview <ArrowRight aria-hidden="true" />
      </span>
    </Link>
  );
}

export function ProductsPage() {
  const location = useRouterState({ select: (state) => state.location });

  // Keep keyboard navigation at the category reached by a shortcut or a detail-page return link.
  // Scrolling remains with the router so native Back/Forward scroll restoration is preserved.
  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash)?.focus({ preventScroll: true });
    }
  }, [location.hash, location.state.__TSR_key]);

  return (
    <main className="products-page">
      <header className="products-intro">
        <div className="products-shell">
          <p className="products-eyebrow">
            <span aria-hidden="true" />
            Our products
          </p>
          <h1>One ecosystem. Many possibilities.</h1>
          <p className="products-lead">
            Explore the products and digital ventures taking shape under SULTANIX TECHNOLOGIES LTD.
          </p>
        </div>
      </header>

      <div className="products-directory products-shell">
        <div className="products-directory-heading">
          <h2>Explore the portfolio</h2>
          <p>
            {productCount(allProducts.length)} <span aria-hidden="true">·</span>{" "}
            {productCategories.length} categories
          </p>
        </div>
        <nav aria-label="Product categories" className="products-shortcuts">
          {productCategories.map((category) => (
            <Link
              key={category.name}
              to="/products"
              hash={categoryId(category.name)}
              activeOptions={{ exact: true, includeHash: true }}
              hashScrollIntoView={{ behavior: "instant", block: "start" }}
              className="products-shortcut"
            >
              <span className="products-shortcut-name">{category.name}</span>
              <span className="products-shortcut-bottom">
                <span>{productCount(category.products.length)}</span>
                <ArrowDown aria-hidden="true" />
              </span>
            </Link>
          ))}
        </nav>
        <aside className="products-note" aria-label="Portfolio information">
          <span className="products-eyebrow">
            <span aria-hidden="true" />
            Portfolio information
          </span>
          <p>
            Product availability and launch status have not yet been confirmed. No external
            destinations are listed until official links are provided.
          </p>
        </aside>

        {productCategories.map((category, index) => (
          <section
            className="products-category"
            key={category.name}
            aria-labelledby={categoryId(category.name)}
          >
            <div className="products-category-heading">
              <span className="products-section-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")} / PORTFOLIO
              </span>
              <div className="products-category-copy">
                <div className="products-category-title">
                  <h2 id={categoryId(category.name)} tabIndex={-1}>
                    {category.name}
                  </h2>
                  <span className="products-category-count">
                    {productCount(category.products.length)}
                  </span>
                </div>
                <p>{category.introduction}</p>
              </div>
            </div>
            <div className="products-grid">
              {category.products.map((product) => (
                <CatalogCard key={product.slug} product={{ ...product, category: category.name }} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

export function ProductDetailPage({ product }: { product: Product }) {
  const categoryHash = categoryId(product.category);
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
            <Link
              to="/products"
              hash={categoryHash}
              activeOptions={{ exact: true, includeHash: true }}
              hashScrollIntoView={{ behavior: "instant", block: "start" }}
            >
              {product.category}
            </Link>
          </li>
          <li>
            <ChevronRight aria-hidden="true" />
            <span aria-current="page">{product.name}</span>
          </li>
        </ol>
      </nav>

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
          <Link
            to="/products"
            hash={categoryHash}
            activeOptions={{ exact: true, includeHash: true }}
            hashScrollIntoView={{ behavior: "instant", block: "start" }}
            className="products-return-link"
          >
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
            <Link
              to="/products"
              hash={categoryHash}
              activeOptions={{ exact: true, includeHash: true }}
              hashScrollIntoView={{ behavior: "instant", block: "start" }}
              className="products-text-link"
            >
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
