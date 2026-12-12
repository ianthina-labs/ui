import * as React from "react";
import { cn } from "../utils/cn";
import {
  fittedChambers,
  fittedOuterWall,
  shellGeometry60,
} from "../geometry/shell";

export type FacetProduct =
  | "account"
  | "core"
  | "scan"
  | "migrate"
  | "vault"
  | "guard"
  | "sunset";

export type FacetUtility =
  | "wallet"
  | "sign"
  | "key"
  | "shield"
  | "alert"
  | "check"
  | "copy"
  | "external"
  | "search"
  | "settings"
  | "chevron"
  | "menu";

export type FacetName = FacetProduct | FacetUtility;

export interface FacetIconProps extends React.SVGAttributes<SVGSVGElement> {
  name: FacetName;
  size?: number;
  title?: string;
}

const PRODUCT_ALIASES: Record<string, FacetProduct> = {
  core: "account",
  account: "account",
};

function productFill(
  kind: FacetProduct,
  i: number,
  n: number,
): { fill: string; strokeDasharray?: string; strokeWidth?: number } {
  const k = PRODUCT_ALIASES[kind] ?? kind;
  if (k === "account") {
    return { fill: i % 2 === 0 ? "#7B4EFF" : "#A892FF" };
  }
  if (k === "scan") {
    return { fill: i >= n - 3 ? "#7B4EFF" : "none" };
  }
  if (k === "vault") {
    return { fill: i < 4 ? "#7B4EFF" : "none" };
  }
  if (k === "migrate") {
    if (i === n - 1) return { fill: "#7B4EFF" };
    if (i === n - 2) return { fill: "#A892FF" };
    return { fill: "none" };
  }
  if (k === "sunset") {
    return {
      fill: i < n - 2 ? "none" : "#5B3CE2",
      strokeDasharray: i < n - 2 ? "2 2" : undefined,
    };
  }
  if (k === "guard") {
    return { fill: "none", strokeWidth: 0.8 };
  }
  return { fill: "none" };
}

const UTILITIES = new Set<FacetUtility>([
  "wallet",
  "sign",
  "key",
  "shield",
  "alert",
  "check",
  "copy",
  "external",
  "search",
  "settings",
  "chevron",
  "menu",
]);

function UtilityGlyph({ name }: { name: FacetUtility; size?: number }) {
  const sw = 1.5;
  const common = {
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: sw,
    strokeLinejoin: "miter" as const,
    strokeLinecap: "square" as const,
  };
  // Facet-grid oriented: square nodes, 40°-friendly angles, no curves where avoidable
  switch (name) {
    case "wallet":
      return (
        <>
          <rect x="4" y="7" width="16" height="12" {...common} />
          <path d="M4 10 H20" {...common} />
          <rect x="14" y="12" width="4" height="3" {...common} />
        </>
      );
    case "sign":
      return (
        <>
          <path d="M5 17 L9 7 L15 17 Z" {...common} />
          <path d="M7.5 13 H12.5" {...common} />
          <path d="M17 7 L19 9 L12 16 L10 16 L10 14 Z" {...common} />
        </>
      );
    case "key":
      return (
        <>
          <rect x="4" y="9" width="8" height="8" {...common} />
          <path d="M12 13 H20" {...common} />
          <path d="M17 13 V16" {...common} />
          <path d="M20 13 V15" {...common} />
        </>
      );
    case "shield":
      return (
        <path d="M12 3 L20 6 V12 C20 16 16 20 12 21 C8 20 4 16 4 12 V6 Z" {...common} />
      );
    case "alert":
      return (
        <>
          <path d="M12 4 L21 19 H3 Z" {...common} />
          <path d="M12 10 V14" {...common} />
          <rect x="11.25" y="16" width="1.5" height="1.5" fill="currentColor" stroke="none" />
        </>
      );
    case "check":
      return <path d="M5 12 L10 17 L19 7" {...common} />;
    case "copy":
      return (
        <>
          <rect x="8" y="8" width="11" height="11" {...common} />
          <path d="M5 16 V5 H16" {...common} />
        </>
      );
    case "external":
      return (
        <>
          <path d="M10 5 H5 V19 H19 V14" {...common} />
          <path d="M13 5 H19 V11" {...common} />
          <path d="M19 5 L11 13" {...common} />
        </>
      );
    case "search":
      return (
        <>
          <rect x="5" y="5" width="11" height="11" {...common} />
          <path d="M15 15 L20 20" {...common} />
        </>
      );
    case "settings":
      return (
        <>
          <rect x="9" y="9" width="6" height="6" {...common} />
          <path d="M12 3 V6 M12 18 V21 M3 12 H6 M18 12 H21 M5 5 L7.5 7.5 M16.5 16.5 L19 19 M19 5 L16.5 7.5 M7.5 16.5 L5 19" {...common} />
        </>
      );
    case "chevron":
      return <path d="M9 6 L15 12 L9 18" {...common} />;
    case "menu":
      return (
        <>
          <path d="M4 7 H20" {...common} />
          <path d="M4 12 H20" {...common} />
          <path d="M4 17 H20" {...common} />
        </>
      );
    default:
      return <rect x="6" y="6" width="12" height="12" {...common} />;
  }
}

function ProductGlyph({ name, size }: { name: FacetProduct; size: number }) {
  const geo = shellGeometry60();
  const { polygons } = fittedChambers(geo, size, 1.5);
  const n = polygons.length;
  const kind = (PRODUCT_ALIASES[name] ?? name) as FacetProduct;
  const outer = fittedOuterWall(geo, size, 1.5);
  const sw = size <= 16 ? 1.6 : 1.25;

  return (
    <>
      {polygons.map((pts, i) => {
        const style = productFill(kind, i, n);
        return (
          <polygon
            key={i}
            points={pts}
            fill={style.fill}
            stroke={style.fill === "none" ? "currentColor" : "var(--ia-bg, #110E1C)"}
            strokeWidth={style.strokeWidth ?? sw}
            strokeLinejoin="miter"
            strokeDasharray={style.strokeDasharray}
          />
        );
      })}
      {kind === "guard" ? (
        <polyline
          points={outer}
          fill="none"
          stroke="#7B4EFF"
          strokeWidth={size <= 16 ? 2.4 : 2.2}
          strokeLinejoin="miter"
        />
      ) : null}
      {kind === "scan" ? (
        <polyline points={outer} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="miter" />
      ) : null}
    </>
  );
}

/** Facet-grid icons — product shells + utility glyphs. */
export function FacetIcon({
  name,
  size = 20,
  className,
  title,
  ...props
}: FacetIconProps) {
  const isUtil = UTILITIES.has(name as FacetUtility);
  const label = title ?? name;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={isUtil ? "0 0 24 24" : `0 0 ${size} ${size}`}
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className={cn("ia-facet-icon", className)}
      {...props}
    >
      <title>{label}</title>
      {isUtil ? (
        <UtilityGlyph name={name as FacetUtility} size={size} />
      ) : (
        <ProductGlyph name={name as FacetProduct} size={size} />
      )}
    </svg>
  );
}
