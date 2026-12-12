import * as React from "react";
import { cn } from "../../utils/cn";
import { FacetIcon, type FacetName } from "../../icons";
import { BottomSheet } from "../BottomSheet";

export interface MobileTabBarProps {
  /** Current route path (used to mark the active tab). */
  current: string;
  /** Navigate to a tab or More-sheet destination. */
  onNavigate?: (href: string) => void;
  className?: string;
}

interface TabDef {
  id: string;
  label: string;
  href: string;
  icon: FacetName;
}

const PRIMARY_TABS: TabDef[] = [
  { id: "account", label: "Account", href: "/app", icon: "account" },
  { id: "scan", label: "Scan", href: "/scan", icon: "scan" },
  { id: "migrate", label: "Migrate", href: "/migrate", icon: "migrate" },
  { id: "vault", label: "Vault", href: "/vault", icon: "vault" },
  { id: "guard", label: "Guard", href: "/guard", icon: "guard" },
];

const MORE_ITEMS: TabDef[] = [
  { id: "sunset", label: "Sunset", href: "/sunset", icon: "sunset" },
  { id: "settings", label: "Settings", href: "/settings", icon: "settings" },
];

function matchTab(current: string, href: string): boolean {
  if (current === href) return true;
  if (href === "/app") return current === "/app" || current.startsWith("/app/");
  return current === href || current.startsWith(`${href}/`);
}

/**
 * Fixed bottom tab bar for native-mobile HubShell.
 * Primary product tabs plus a More sheet for Sunset and Settings.
 * Touch targets are ≥44px with safe-area bottom padding.
 */
export function MobileTabBar({ current, onNavigate, className }: MobileTabBarProps) {
  const [moreOpen, setMoreOpen] = React.useState(false);
  const moreActive = MORE_ITEMS.some((t) => matchTab(current, t.href));

  return (
    <>
      <nav
        className={cn("ia-mobile-tabbar", className)}
        aria-label="Primary"
      >
        {PRIMARY_TABS.map((tab) => {
          const active = matchTab(current, tab.href);
          return (
            <button
              key={tab.id}
              type="button"
              className={cn("ia-mobile-tabbar-item", active && "ia-mobile-tabbar-item--active")}
              aria-current={active ? "page" : undefined}
              onClick={() => onNavigate?.(tab.href)}
            >
              <span className="ia-mobile-tabbar-icon" aria-hidden>
                <FacetIcon name={tab.icon} size={18} />
              </span>
              <span className="ia-mobile-tabbar-label">{tab.label}</span>
              {active ? <span className="ia-mobile-tabbar-mark" aria-hidden /> : null}
            </button>
          );
        })}
        <button
          type="button"
          className={cn(
            "ia-mobile-tabbar-item",
            (moreOpen || moreActive) && "ia-mobile-tabbar-item--active",
          )}
          aria-haspopup="dialog"
          aria-expanded={moreOpen}
          onClick={() => setMoreOpen(true)}
        >
          <span className="ia-mobile-tabbar-icon" aria-hidden>
            <FacetIcon name="menu" size={18} />
          </span>
          <span className="ia-mobile-tabbar-label">More</span>
          {moreActive ? <span className="ia-mobile-tabbar-mark" aria-hidden /> : null}
        </button>
      </nav>

      <BottomSheet
        open={moreOpen}
        onOpenChange={setMoreOpen}
        title="More"
      >
        <ul className="ia-mobile-more-list">
          {MORE_ITEMS.map((item) => {
            const active = matchTab(current, item.href);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={cn(
                    "ia-mobile-more-item",
                    active && "ia-mobile-more-item--active",
                  )}
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setMoreOpen(false);
                    onNavigate?.(item.href);
                  }}
                >
                  <FacetIcon name={item.icon} size={18} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </BottomSheet>
    </>
  );
}
