import * as React from "react";
import { cn } from "../../utils/cn";
import { Badge } from "../Badge";
import { products, type ProductInfo } from "../../navigation/products";

export function MarketingSection({
  title,
  children,
  meta,
  className,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
  meta?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("ia-marketing-section", className)}>
      {meta ? <div className="ia-meta">{meta}</div> : null}
      <h2 className="ia-marketing-section-title">{title}</h2>
      <div className="ia-marketing-section-body">{children}</div>
    </section>
  );
}

export function ProductCard({
  product,
  onNavigate,
  className,
}: {
  product: ProductInfo;
  onNavigate?: (href: string) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={cn("ia-product-card", className)}
      onClick={() => onNavigate?.(product.path)}
    >
      <div className="ia-product-card-top">
        <span className="ia-product-card-name">{product.name}</span>
        <Badge tone={product.status === "live" ? "success" : "neutral"}>{product.status}</Badge>
      </div>
      <p className="ia-product-card-desc">{product.description}</p>
      <span className="ia-mono ia-product-card-path">{product.path}</span>
    </button>
  );
}

export function ProductGrid({
  onNavigate,
  items = products.filter((p) => p.id !== "hub"),
}: {
  onNavigate?: (href: string) => void;
  items?: ProductInfo[];
}) {
  return (
    <div className="ia-product-grid">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} onNavigate={onNavigate} />
      ))}
    </div>
  );
}

export function Footer({
  className,
}: {
  className?: string;
}) {
  return (
    <footer className={cn("ia-footer", className)}>
      <span className="ia-mono">© {new Date().getFullYear()} Ianthina Labs</span>
      <div className="ia-footer-links">
        <a href="https://docs.ianthina.xyz">Docs</a>
        <a href="https://github.com/ianthina-labs">GitHub</a>
      </div>
    </footer>
  );
}
