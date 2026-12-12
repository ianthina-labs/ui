import * as React from "react";
import { cn } from "../../utils/cn";
import { Badge } from "../Badge";
import {
  products,
  hubFacts,
  howItWorks,
  type ProductInfo,
} from "../../navigation/products";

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

/** Faceted-shell construction: golden-ratio spiral with construction lines + angle marks. */
export function ConstructionSpiral({ className }: { className?: string }) {
  const phi = 1.6180339887;
  const boxes: { x: number; y: number; s: number }[] = [];
  let x = 40;
  let y = 40;
  let s = 220;
  // Approximate φ-rectangle spiral chambers
  const dirs = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ] as const;
  for (let i = 0; i < 7; i++) {
    boxes.push({ x, y, s });
    const next = s / phi;
    const [dx, dy] = dirs[i % 4];
    if (dx === 1) x = x + s - next;
    if (dx === -1) x = x;
    if (dy === 1) y = y + s - next;
    if (dy === -1) y = y;
    if (dx !== 0) {
      /* horizontal step already adjusted x */
    }
    if (i % 4 === 0) {
      x = x + s - next;
      /* stay top */
    } else if (i % 4 === 1) {
      y = y + s - next;
    } else if (i % 4 === 2) {
      x = x;
      y = y;
    } else {
      y = y;
    }
    s = next;
  }

  // Hand-tuned construction for a clean schematic look
  return (
    <svg
      className={cn("ia-construction", className)}
      viewBox="0 0 480 320"
      role="img"
      aria-label="Faceted shell construction — golden-ratio spiral with angle annotations"
    >
      <title>Faceted shell construction</title>
      {/* Grid reference */}
      <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.5">
        {Array.from({ length: 17 }, (_, i) => (
          <line key={`v${i}`} x1={20 + i * 28} y1={16} x2={20 + i * 28} y2={304} />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`h${i}`} x1={20} y1={16 + i * 28} x2={460} y2={16 + i * 28} />
        ))}
      </g>
      {/* φ rectangles */}
      <g fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1">
        <rect x="48" y="40" width="292" height="180" />
        <rect x="228" y="40" width="112" height="180" />
        <rect x="228" y="151" width="112" height="69" />
        <rect x="228" y="40" width="69" height="111" />
        <rect x="271" y="40" width="69" height="68" />
        <rect x="271" y="82" width="42" height="68" />
        <rect x="297" y="82" width="43" height="42" />
      </g>
      {/* Spiral arc approximations */}
      <path
        d="M48 220 C48 120, 148 40, 248 40 C310 40, 340 80, 340 120 C340 160, 310 186, 280 186 C255 186, 240 170, 240 150 C240 130, 255 118, 275 118 C290 118, 300 128, 300 140"
        fill="none"
        stroke="var(--ia-accent)"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Faceted shell outline (chambered) */}
      <path
        d="M120 200 L180 120 L260 100 L340 150 L360 210 L300 260 L200 250 Z"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M160 190 L200 140 L250 130 L300 165 L310 205 L270 235 L200 230 Z"
        fill="none"
        stroke="var(--ia-accent)"
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      {/* Angle annotations */}
      <g className="ia-construction-anno" fill="currentColor" fontSize="9" fontFamily="var(--ia-font-mono)">
        <text x="52" y="34" opacity="0.65">
          φ = 1.618
        </text>
        <text x="340" y="34" opacity="0.65">
          90°
        </text>
        <path d="M340 40 A14 14 0 0 1 354 54" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <text x="48" y="236" opacity="0.65">
          1
        </text>
        <text x="220" y="236" opacity="0.65">
          1/φ
        </text>
        <text x="300" y="280" opacity="0.65">
          chambered spiral
        </text>
        <line x1="48" y1="228" x2="340" y2="228" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 3" />
      </g>
      {/* Crop marks */}
      <g stroke="currentColor" strokeOpacity="0.4" strokeWidth="1">
        <path d="M20 28 H28 M20 28 V36" />
        <path d="M460 28 H452 M460 28 V36" />
        <path d="M20 292 H28 M20 292 V284" />
        <path d="M460 292 H452 M460 292 V284" />
      </g>
    </svg>
  );
}

export function ReadoutStrip({ className }: { className?: string }) {
  const cells = [
    { k: "chain", v: String(hubFacts.chainId) },
    { k: "network", v: hubFacts.chainName },
    { k: "scheme", v: hubFacts.mldsa },
    { k: "standard", v: hubFacts.fips },
    { k: "pk", v: `${hubFacts.mldsaPkBytes} B` },
    { k: "sig", v: `${hubFacts.mldsaSigBytes} B` },
    { k: "hybrid", v: hubFacts.hybrid },
    { k: "products", v: String(products.length) },
    { k: "live", v: String(hubFacts.productsLive) },
    { k: "testnet", v: String(hubFacts.productsTestnet) },
  ];
  return (
    <div className={cn("ia-readout", className)} role="group" aria-label="Protocol readout">
      {cells.map((c) => (
        <div key={c.k} className="ia-readout-cell">
          <div className="ia-meta">{c.k}</div>
          <div className="ia-readout-value ia-mono">{c.v}</div>
        </div>
      ))}
    </div>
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

/** Dense products matrix — preferred over cards on the hub landing. */
export function ProductsTable({
  onNavigate,
  items = products.filter((p) => p.id !== "hub"),
}: {
  onNavigate?: (href: string) => void;
  items?: ProductInfo[];
}) {
  return (
    <div className="ia-table-wrap ia-products-table">
      <table className="ia-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>What it does</th>
            <th>Path</th>
            <th>Status</th>
            <th>Key primitive</th>
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr
              key={p.id}
              className="ia-table-row--clickable"
              onClick={() => onNavigate?.(p.path)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onNavigate?.(p.path);
                }
              }}
            >
              <td className="ia-products-table-name">{p.name}</td>
              <td>{p.description}</td>
              <td className="ia-mono">{p.path}</td>
              <td>
                <Badge tone={p.status === "live" ? "success" : "neutral"}>{p.status}</Badge>
              </td>
              <td className="ia-mono">{p.primitive}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HowItWorks({ className }: { className?: string }) {
  return (
    <ol className={cn("ia-how", className)}>
      {howItWorks.map((step) => (
        <li key={step.n} className="ia-how-step">
          <span className="ia-how-n ia-mono">{step.n}</span>
          <div className="ia-how-body">
            <div className="ia-how-title">{step.title}</div>
            <p className="ia-how-text">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn("ia-footer", className)}>
      <span className="ia-mono">© {new Date().getFullYear()} Ianthina Labs</span>
      <div className="ia-footer-links">
        <a href="https://docs.ianthina.xyz">Docs</a>
        <a href="https://github.com/ianthina-labs">GitHub</a>
        <span className="ia-meta">Apache-2.0</span>
      </div>
    </footer>
  );
}
