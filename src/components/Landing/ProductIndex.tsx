import * as React from "react";
import { cn } from "../../utils/cn";
import { products, type ProductInfo } from "../../navigation/products";
import { FacetIcon } from "../../icons";

export interface ProductIndexProps extends React.HTMLAttributes<HTMLElement> {
  items?: ProductInfo[];
  onNavigate?: (href: string) => void;
  title?: string;
}

/** Preferred Swiss index order ending with Guard as 06. */
const INDEX_ORDER = ["core", "scan", "migrate", "vault", "sunset", "guard"] as const;

function orderedProducts(items: ProductInfo[]): ProductInfo[] {
  const map = new Map(items.map((p) => [p.id, p]));
  const out: ProductInfo[] = [];
  for (const id of INDEX_ORDER) {
    const p = map.get(id);
    if (p) out.push(p);
  }
  for (const p of items) {
    if (!INDEX_ORDER.includes(p.id as (typeof INDEX_ORDER)[number])) out.push(p);
  }
  return out;
}

/**
 * Numbered Swiss product list — 01 Account /app … with one primitive each.
 * On mobile: full-width tappable rows with chevron.
 */
export function ProductIndex({
  items = products,
  onNavigate,
  title = "Products",
  className,
  ...props
}: ProductIndexProps) {
  const rows = orderedProducts(items);

  return (
    <section className={cn("ia-product-index", className)} {...props}>
      <div className="ia-product-index-head">
        <div className="ia-mono ia-product-index-kicker">Directory</div>
        <h2>{title}</h2>
      </div>
      <ol className="ia-product-index-list">
        {rows.map((p, i) => {
          const n = String(i + 1).padStart(2, "0");
          return (
            <li key={p.id} className="ia-product-index-row">
              <a
                href={p.path}
                className="ia-product-index-link"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(p.path);
                  }
                }}
              >
                <span className="ia-product-index-n ia-mono">{n}</span>
                <span className="ia-product-index-name">{p.name}</span>
                <span className="ia-product-index-path ia-mono">{p.path}</span>
                <span className="ia-product-index-primitive ia-mono">{p.primitive}</span>
                <span className="ia-product-index-chevron" aria-hidden>
                  <FacetIcon name="chevron" size={16} />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
