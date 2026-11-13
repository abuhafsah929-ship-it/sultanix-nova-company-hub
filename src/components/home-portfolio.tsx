import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Cpu, GraduationCap, Layers3, Orbit } from "lucide-react";
import { ProductCard } from "@/components/site";
import { productCategories } from "@/lib/products";

const categoryIcons = [Cpu, Layers3, GraduationCap, Orbit];

/** A progressively rendered catalog: every product and destination comes from the shared source. */
export function HomePortfolio({
  selectedCategory,
  onCategoryChange,
}: { selectedCategory?: number; onCategoryChange?: (category: number) => void } = {}) {
  const [internalCategory, setInternalCategory] = useState(0);
  const activeCategory = selectedCategory ?? internalCategory;
  function selectCategory(index: number) {
    setInternalCategory(index);
    onCategoryChange?.(index);
  }
  const id = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % productCategories.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (index - 1 + productCategories.length) % productCategories.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = productCategories.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectCategory(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      id="ecosystem"
      className="home-portfolio premium-section"
      aria-labelledby={`${id}-heading`}
    >
      <div className="premium-container">
        <div className="home-portfolio-heading">
          <div>
            <span className="premium-eyebrow">
              <span />
              The SULTANIX ecosystem
            </span>
            <h2 id={`${id}-heading`}>
              Distinct ideas.
              <br />
              <span>One connected portfolio.</span>
            </h2>
          </div>
          <div>
            <p>Explore the products and ventures taking shape across our digital ecosystem.</p>
            <Link to="/products" className="premium-link">
              View the full portfolio <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="home-portfolio-tabs" role="tablist" aria-label="Product categories">
          {productCategories.map((category, index) => {
            const Icon = categoryIcons[index];
            return (
              <button
                key={category.name}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-controls={`${id}-panel-${index}`}
                aria-selected={activeCategory === index}
                tabIndex={activeCategory === index ? 0 : -1}
                onClick={() => selectCategory(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <Icon aria-hidden="true" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {productCategories.map((category, index) => (
          <div
            key={category.name}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={activeCategory !== index}
            tabIndex={activeCategory === index ? 0 : -1}
            className="home-portfolio-panel"
            data-count={category.products.length}
          >
            {category.products.map((product, productIndex) => (
              <ProductCard
                key={product.slug}
                product={{ ...product, category: category.name }}
                featured={productIndex === 0}
              />
            ))}
          </div>
        ))}

        <div className="home-portfolio-note">
          <span className="home-portfolio-note-mark" aria-hidden="true" />
          <p>
            Product availability and launch status have not yet been confirmed. Explore each product
            for the information currently available.
          </p>
          <span className="premium-section-number" aria-hidden="true">
            02 / THE PORTFOLIO
          </span>
        </div>
      </div>
    </section>
  );
}
