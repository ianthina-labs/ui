import * as React from "react";
import { cn } from "../../utils/cn";
import { products, hubFacts, type ProductInfo } from "../../navigation/products";
import { shellGeometry40, fitPoints, pointsToPolygon, SPIRAL_B, PHI } from "../../geometry/shell";

export function MarketingSection({
  title, children, meta, className,
}: { title: React.ReactNode; children?: React.ReactNode; meta?: React.ReactNode; className?: string }) {
  return (
    <section className={cn("ia-marketing-section", className)}>
      {meta ? <div className="ia-meta">{meta}</div> : null}
      <h2 className="ia-marketing-section-title">{title}</h2>
      <div className="ia-marketing-section-body">{children}</div>
    </section>
  );
}

export function ConstructionSpiral({ className }: { className?: string }) {
  const W = 480, H = 300;
  const geo = shellGeometry40();
  const all = [...geo.points, [0, 0] as const];
  const m = fitPoints(all, W - 160, H, 24);
  const o = m.map([0, 0]);
  const spiral: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const th = (i / 200) * (520 * Math.PI) / 180;
    const r = Math.exp(SPIRAL_B * th);
    const p = m.map([r * Math.cos(th), -r * Math.sin(th)]);
    spiral.push(`${p[0].toFixed(1)},${p[1].toFixed(1)}`);
  }
  return (
    <svg className={cn("ia-construction", className)} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Faceted shell construction from golden logarithmic spiral">
      <title>Shell construction</title>
      <g stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.5">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={16 + i * 24} y1={12} x2={16 + i * 24} y2={H - 12} />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`h${i}`} x1={16} y1={12 + i * 28} x2={W - 150} y2={12 + i * 28} />
        ))}
      </g>
      {geo.points.map((p, i) => {
        const q = m.map(p);
        return <line key={i} x1={o[0]} y1={o[1]} x2={q[0]} y2={q[1]} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.6" strokeDasharray="3 3" />;
      })}
      <polyline points={spiral.join(" ")} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="1 3" />
      {geo.chambers.map((c, i) => (
        <polygon key={i} points={pointsToPolygon(c.map(m.map))} fill="none" stroke="#7B4EFF" strokeWidth="1.3" strokeLinejoin="miter" />
      ))}
      <circle cx={o[0]} cy={o[1]} r={3} fill="#7B4EFF" />
      <g fontFamily="var(--ia-font-schematic-mono)" fontSize="10" fill="currentColor" opacity="0.65">
        <text x={W - 148} y={36}>CONSTRUCTION</text>
        <text x={W - 148} y={54}>r(θ)=e^(bθ)</text>
        <text x={W - 148} y={72}>b=lnφ/(π/2)</text>
        <text x={W - 148} y={90}>≈{SPIRAL_B.toFixed(4)}</text>
        <text x={W - 148} y={114}>step θ=40°</text>
        <text x={W - 148} y={132}>φ≈{PHI.toFixed(4)}</text>
        <text x={W - 148} y={156}>chambers {geo.chambers.length}</text>
        <text x={W - 148} y={174}>septa k→k−9</text>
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

export function ProductCard({ product, onNavigate, className }: { product: ProductInfo; onNavigate?: (href: string) => void; className?: string }) {
  return (
    <button type="button" className={cn("ia-product-card", className)} onClick={() => onNavigate?.(product.path)}>
      <div className="ia-product-card-top">
        <span className="ia-product-card-name">{product.name}</span>
        <span className="ia-mono" style={{ fontSize: 11 }}>{product.status}</span>
      </div>
      <p className="ia-product-card-desc">{product.description}</p>
      <span className="ia-mono ia-product-card-path">{product.path}</span>
    </button>
  );
}

export function ProductGrid({ onNavigate, items = products }: { onNavigate?: (href: string) => void; items?: ProductInfo[] }) {
  return (
    <div className="ia-product-grid">
      {items.map((p) => <ProductCard key={p.id} product={p} onNavigate={onNavigate} />)}
    </div>
  );
}

export function ProductsTable({ onNavigate, items = products }: { onNavigate?: (href: string) => void; items?: ProductInfo[] }) {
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
              <td><span className={p.status === "live" ? "ia-status-dot ia-status-dot--live" : p.status === "soon" ? "ia-status-dot ia-status-dot--soon" : "ia-status-dot ia-status-dot--testnet"} aria-hidden /> <span className="ia-mono">{p.status}</span></td>
              <td className="ia-mono">{p.primitive}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const HOW = [
  { n: "01", title: "Inventory", body: "Scan maps accounts by signature scheme (ECDSA, hybrid, ML-DSA)." },
  { n: "02", title: "Migrate", body: "Migrate wraps secp256k1 with ML-DSA-44 (FIPS 204) into a hybrid account." },
  { n: "03", title: "Operate", body: "Vault and Guard sign under hybrid attestation on Monad." },
  { n: "04", title: "Recover", body: "Sunset opens a timed recovery window if primary keys are lost." },
] as const;

export function HowItWorks({ className }: { className?: string }) {
  return (
    <ol className={cn("ia-how", className)}>
      {HOW.map((step) => (
        <li key={step.n} className="ia-how-step">
          <span className="ia-how-n ia-mono">{step.n}</span>
          <div>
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
