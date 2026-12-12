import * as React from "react";
import {
  ArrowRightLeft,
  Bot,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Radar,
  Shield,
  Sunset,
  Vault,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { Logo } from "../../logo/Logo";
import { navigation, footerNav, type NavGroup } from "../../navigation/products";
import { ChainBadge } from "../ChainBadge";

const ICONS: Record<NavGroup["icon"], LucideIcon> = {
  shield: Shield,
  radar: Radar,
  vault: Vault,
  bot: Bot,
  "arrow-right-left": ArrowRightLeft,
  sunset: Sunset,
};

export interface SideNavProps {
  current?: string;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  onNavigate?: (href: string) => void;
  walletSlot?: React.ReactNode;
  className?: string;
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
}

function isActive(pathname: string | undefined, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(href + "/");
}

export function SideNav({
  current = "/",
  collapsed = false,
  onCollapsedChange,
  onNavigate,
  walletSlot,
  className,
  mobileOpen,
  onMobileOpenChange,
}: SideNavProps) {
  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const g of navigation) {
      init[g.id] = g.items.some((i) => isActive(current, i.href)) || isActive(current, g.href);
    }
    return init;
  });

  function toggleGroup(id: string) {
    setOpenGroups((s) => ({ ...s, [id]: !s[id] }));
  }

  function nav(href: string) {
    onNavigate?.(href);
    onMobileOpenChange?.(false);
  }

  const body = (
    <aside
      className={cn("ia-sidenav", collapsed && "ia-sidenav--collapsed", className)}
      aria-label="Product navigation"
    >
      <div className="ia-sidenav-brand">
        <button
          type="button"
          className="ia-sidenav-brand-btn"
          onClick={() => nav("/")}
          aria-label="Ianthina Hub"
        >
          <Logo size={collapsed ? 20 : 22} tone="auto" />
          {!collapsed ? (
            <span className="ia-sidenav-wordmark">
              <span className="ia-sidenav-word-ianthina">Ianthina</span>
              <span className="ia-sidenav-word-labs">Labs</span>
            </span>
          ) : null}
        </button>
        <button
          type="button"
          className="ia-sidenav-collapse"
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          onClick={() => onCollapsedChange?.(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight size={14} strokeWidth={1.5} aria-hidden />
          ) : (
            <ChevronLeft size={14} strokeWidth={1.5} aria-hidden />
          )}
        </button>
      </div>

      <nav className="ia-sidenav-scroll">
        {navigation.map((group) => (
          <SideNavGroup
            key={group.id}
            group={group}
            current={current}
            collapsed={collapsed}
            open={!!openGroups[group.id]}
            onToggle={() => toggleGroup(group.id)}
            onNavigate={nav}
          />
        ))}
      </nav>

      <div className="ia-sidenav-footer">
        {footerNav.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn("ia-sidenav-link", isActive(current, item.href) && "ia-sidenav-link--active")}
            title={item.label}
            onClick={() => nav(item.href)}
          >
            <span className="ia-sidenav-link-label">
              {collapsed ? item.label.slice(0, 1) : item.label}
            </span>
          </button>
        ))}
        <div className="ia-sidenav-wallet">
          {!collapsed ? <ChainBadge /> : null}
          {walletSlot}
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="ia-sidenav-desktop">{body}</div>
      {mobileOpen ? (
        <div className="ia-sidenav-mobile">
          <button
            type="button"
            className="ia-overlay"
            aria-label="Close navigation"
            onClick={() => onMobileOpenChange?.(false)}
          />
          <div className="ia-sidenav-mobile-panel">{body}</div>
        </div>
      ) : null}
    </>
  );
}

function SideNavGroup({
  group,
  current,
  collapsed,
  open,
  onToggle,
  onNavigate,
}: {
  group: NavGroup;
  current: string;
  collapsed: boolean;
  open: boolean;
  onToggle: () => void;
  onNavigate: (href: string) => void;
}) {
  const groupActive =
    group.items.some((i) => isActive(current, i.href)) || isActive(current, group.href);
  const Icon = ICONS[group.icon];
  const count = group.items.length;
  const statusDot =
    group.status === "live" ? "ia-status-dot--live" : group.status === "soon" ? "ia-status-dot--soon" : "ia-status-dot--testnet";

  return (
    <div className={cn("ia-sidenav-group", groupActive && "ia-sidenav-group--active")}>
      <button
        type="button"
        className={cn("ia-sidenav-group-btn", groupActive && "ia-sidenav-group-btn--active")}
        aria-expanded={collapsed ? undefined : open}
        title={group.label}
        onClick={() => {
          if (collapsed) onNavigate(group.href);
          else onToggle();
        }}
      >
        <Icon size={16} strokeWidth={1.5} className="ia-sidenav-icon" aria-hidden />
        {!collapsed ? (
          <>
            <span className="ia-sidenav-group-label">{group.label}</span>
            <span className={cn("ia-status-dot", statusDot)} title={group.status} aria-label={group.status} />
            <span className="ia-sidenav-count ia-mono">{count}</span>
            <span className="ia-sidenav-chevron" aria-hidden>
              {open ? <Minus size={12} strokeWidth={1.5} /> : <Plus size={12} strokeWidth={1.5} />}
            </span>
          </>
        ) : null}
      </button>
      {!collapsed && open ? (
        <ul className="ia-sidenav-sub">
          {group.items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={cn(
                  "ia-sidenav-sub-link",
                  isActive(current, item.href) && "ia-sidenav-sub-link--active",
                )}
                onClick={() => onNavigate(item.href)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
