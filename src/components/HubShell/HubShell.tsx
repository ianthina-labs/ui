import * as React from "react";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { cn } from "../../utils/cn";
import { SideNav } from "../SideNav";
import { CommandPalette } from "../CommandPalette";
import { Button } from "../Button";
import { ChainBadge } from "../ChainBadge";
import { findNavByPath } from "../../navigation/products";
import { ThemeProvider, type IanthinaTheme } from "../../theme/ThemeProvider";

export interface HubShellProps {
  current: string;
  theme?: IanthinaTheme;
  onThemeChange?: (theme: "light" | "dark") => void;
  onNavigate?: (href: string) => void;
  walletSlot?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  breadcrumb?: React.ReactNode;
}

export function HubShell({
  current,
  theme = "dark",
  onThemeChange,
  onNavigate,
  walletSlot,
  children,
  className,
  breadcrumb,
}: HubShellProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const { group, item } = findNavByPath(current);

  const crumbs =
    breadcrumb ??
    (
      <span className="ia-breadcrumb">
        <span className="ia-meta">hub</span>
        {group ? (
          <>
            <span className="ia-breadcrumb-sep">/</span>
            <span>{group.label}</span>
          </>
        ) : null}
        {item ? (
          <>
            <span className="ia-breadcrumb-sep">/</span>
            <span className="ia-mono">{item.label}</span>
          </>
        ) : null}
      </span>
    );

  return (
    <ThemeProvider theme={theme === "system" ? "system" : theme} className={cn("ia-hub", className)}>
      <div className="ia-hub-layout">
        <SideNav
          current={current}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          onNavigate={onNavigate}
          mobileOpen={mobileOpen}
          onMobileOpenChange={setMobileOpen}
        />
        <div className="ia-hub-main">
          <header className="ia-topbar">
            <Button
              variant="ghost"
              size="sm"
              className="ia-topbar-menu"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={16} strokeWidth={1.5} aria-hidden />
            </Button>
            {crumbs}
            <div className="ia-topbar-spacer" />
            <Button variant="secondary" size="sm" onClick={() => setCmdOpen(true)} aria-keyshortcuts="Meta+K">
              <Search size={14} strokeWidth={1.5} aria-hidden />
              <span className="ia-meta">search</span>
              <span className="ia-mono">⌘K</span>
            </Button>
            <ChainBadge />
            {onThemeChange ? (
              <Button
                variant="ghost"
                size="sm"
                aria-label="Toggle theme"
                onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? (
                  <Sun size={16} strokeWidth={1.5} aria-hidden />
                ) : (
                  <Moon size={16} strokeWidth={1.5} aria-hidden />
                )}
              </Button>
            ) : null}
            {walletSlot ? <div className="ia-topbar-wallet">{walletSlot}</div> : null}
          </header>
          <main className="ia-hub-content ia-hub-content--grid">{children}</main>
        </div>
      </div>
      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} onNavigate={onNavigate} />
    </ThemeProvider>
  );
}
