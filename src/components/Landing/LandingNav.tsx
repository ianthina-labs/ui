import * as React from "react";
import { cn } from "../../utils/cn";
import { Logo } from "../../logo/Logo";
import { Button } from "../Button";
import { products } from "../../navigation/products";
import { FacetIcon } from "../../icons";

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
 * Below 960px collapses to logo + menu that opens a full-height sheet.
 */
export function LandingNav({
  onNavigate,
  onLaunch,
  links = DEFAULT_LINKS.map((l) => ({ ...l })),
  className,
  ...props
}: LandingNavProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const go = (href: string) => {
    setMenuOpen(false);
    onNavigate?.(href);
  };

  const launch = () => {
    setMenuOpen(false);
    onLaunch?.();
    onNavigate?.(products[0]?.path ?? "/app");
  };

  return (
    <header className={cn("ia-landing-nav", className)} {...props}>
      <a
        href="/"
        className="ia-landing-nav-brand"
        aria-label="Ianthina Labs home"
        onClick={(e) => {
          if (onNavigate) {
            e.preventDefault();
            go("/");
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
                go(l.href);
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
          className="ia-landing-nav-launch"
          onClick={launch}
        >
          Launch app
        </Button>
        <button
          type="button"
          className="ia-landing-nav-menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="ia-landing-nav-sheet"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <FacetIcon name="menu" size={20} />
        </button>
      </div>

      {menuOpen ? (
        <div
          id="ia-landing-nav-sheet"
          className="ia-landing-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
        >
          <div className="ia-landing-nav-sheet-head">
            <Logo variant="lockup" tone="light" size={48} />
            <button
              type="button"
              className="ia-landing-nav-menu-btn"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <span className="ia-landing-nav-close-glyph" aria-hidden>
                ×
              </span>
            </button>
          </div>
          <nav className="ia-landing-nav-sheet-links" aria-label="Products">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="ia-landing-nav-sheet-link"
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
              >
                <span>{l.label}</span>
                <FacetIcon name="chevron" size={16} />
              </a>
            ))}
          </nav>
          <div className="ia-landing-nav-sheet-foot">
            <Button variant="primary" onClick={launch} className="ia-landing-nav-sheet-launch">
              Launch app
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
