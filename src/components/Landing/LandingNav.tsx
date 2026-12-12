import * as React from "react";
import { cn } from "../../utils/cn";
import { Logo } from "../../logo/Logo";
import { Button } from "../Button";
import { products } from "../../navigation/products";

export interface LandingNavProps extends React.HTMLAttributes<HTMLElement> {
  onNavigate?: (href: string) => void;
  onLaunch?: () => void;
  /** Product paths shown in the nav (defaults to first four products). */
  links?: { label: string; href: string }[];
}

const DEFAULT_LINKS = [
  { label: "Account", href: "/app" },
  { label: "Scan", href: "/scan" },
  { label: "Migrate", href: "/migrate" },
  { label: "Guard", href: "/guard" },
] as const;

/**
 * Landing header: Outfit lockup + product links + Launch app.
 */
export function LandingNav({
  onNavigate,
  onLaunch,
  links = DEFAULT_LINKS.map((l) => ({ ...l })),
  className,
  ...props
}: LandingNavProps) {
  return (
    <header className={cn("ia-landing-nav", className)} {...props}>
      <a
        href="/"
        className="ia-landing-nav-brand"
        aria-label="Ianthina Labs home"
        onClick={(e) => {
          if (onNavigate) {
            e.preventDefault();
            onNavigate("/");
          }
        }}
      >
        <Logo variant="lockup" tone="light" size={72} />
      </a>
      <nav className="ia-landing-nav-links" aria-label="Products">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(l.href);
              }
            }}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="ia-landing-nav-actions">
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            onLaunch?.();
            onNavigate?.(products[0]?.path ?? "/app");
          }}
        >
          Launch app
        </Button>
      </div>
    </header>
  );
}
