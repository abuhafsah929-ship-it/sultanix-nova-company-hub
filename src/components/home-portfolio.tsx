import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ProductIcon } from "@/components/site";
import { officialProducts } from "@/lib/products";

const conciseDescriptions: Record<string, string> = {
  business: "Planned business management for CRM, invoicing, inventory and operations.",
  assist: "Planned assistants, chatbots, customer support and automation.",
  edu: "Planned school management for records, CBT, examinations and results.",
  secure: "Planned cybersecurity assessment, protection, monitoring and awareness.",
  intelligence: "Planned document processing, translation, summarisation and analysis.",
  "ai-studio": "Foundation Preview toward a planned AI workspace.",
};

/** The Home page features only the approved six-product public catalogue. */
export function HomePortfolio() {
  return (
    <section
      id="ecosystem"
      className="home-portfolio premium-section"
      aria-labelledby="home-products-heading"
    >
      <div className="premium-container">
        <div className="home-portfolio-heading">
          <div>
            <span className="premium-eyebrow">
              <span />
              Official product brands
            </span>
            <h2 id="home-products-heading">
              Six products.
              <br />
              <span>Taking shape.</span>
            </h2>
          </div>
          <div>
            <p>
              Meet the six official SULTANIX product brands and their current development stages.
            </p>
            <Link to="/products" className="premium-link">
              View all product details <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="home-official-products-grid">
          {officialProducts.map((product) => (
            <Link
              key={product.slug}
              to="/products"
              className="product-card home-official-product-card"
              aria-label={`${product.name}, ${product.status}. View official product details`}
            >
              <span className="product-card-top">
                <span className="product-icon">
                  <ProductIcon icon={product.icon} />
                </span>
                <span
                  className={`product-status ${product.status === "Foundation Preview" ? "home-preview-status" : ""}`}
                >
                  <span aria-hidden="true" />
                  {product.status}
                </span>
              </span>
              <span className="product-card-copy">
                <span className="product-card-name">{product.name}</span>
                <span className="product-card-description">
                  {conciseDescriptions[product.slug]}
                </span>
              </span>
              <span className="product-card-action" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>

        <p className="home-portfolio-note">
          <strong>AI Studio Foundation Preview:</strong> The current preview is limited and does not
          provide live AI or production services. Broader capabilities are planned.
        </p>
        <Link to="/products" className="premium-link home-products-link">
          Explore the official Products page <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
