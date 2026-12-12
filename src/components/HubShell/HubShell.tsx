import * as React from "react";
import { cn } from "../../utils/cn";
import { SideNav } from "../SideNav";
import { IntentBar, type IntentBarProps } from "../IntentBar";
import { Button } from "../Button";
import { ChainBadge } from "../ChainBadge";
import { FacetIcon } from "../../icons";
import { findNavByPath } from "../../navigation/products";
import { ThemeProvider, type IanthinaTheme } from "../../theme/ThemeProvider";
import { LiveShell } from "../LiveShell";
import { AppBar } from "../AppBar";
import { MobileTabBar } from "../MobileTabBar";

export interface HubShellProps {
  current: string;
  theme?: IanthinaTheme;
  onThemeChange?: (theme: "light" | "dark") => void;
  onNavigate?: (href: string) => void;
  walletSlot?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  breadcrumb?: React.ReactNode;
  statusLine?: React.ReactNode;
  /** Persistent agent rail (AgentDock). */
  agentDock?: React.ReactNode;
  agentDockOpen?: boolean;
  onAgentDockOpenChange?: (open: boolean) => void;
  /** IntentBar submit from ⌘K overlay / mobile command sheet. */
  onIntentSubmit?: IntentBarProps["onSubmit"];
  intentSuggestions?: IntentBarProps["suggestions"];
  intentMentions?: IntentBarProps["mentions"];
  intentSlashCommands?: IntentBarProps["slashCommands"];
}

function useIsMobile(query = "(max-width: 767px)") {
  const [mobile, setMobile] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);
  return mobile;
}

function parentPath(pathname: string): string | undefined {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length <= 1) return undefined;
  return `/${parts.slice(0, -1).join("/")}`;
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
  statusLine,
  agentDock,
  agentDockOpen = true,
  onAgentDockOpenChange,
  onIntentSubmit,
  intentSuggestions,
  intentMentions,
  intentSlashCommands,
}: HubShellProps) {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [intentOpen, setIntentOpen] = React.useState(false);
  const { group, item } = findNavByPath(current);
  const backHref = parentPath(current);
  const showBack = Boolean(backHref && backHref !== current);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIntentOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const crumbs =
    breadcrumb ?? (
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

  const showDock = Boolean(agentDock) && agentDockOpen && !isMobile;
  const appTitle = group?.label ?? item?.label ?? "Ianthina";
  const appSubtitle = item && group && item.label !== group.label ? item.label : undefined;

  const intentTrailing = (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="ia-app-bar-intent"
        onClick={() => setIntentOpen(true)}
        aria-label="Open intent"
        aria-keyshortcuts="Meta+K"
      >
        <LiveShell size={14} progress={0.55} state="idle" staticFallback />
      </Button>
      {walletSlot ? <div className="ia-topbar-wallet">{walletSlot}</div> : null}
    </>
  );

  return (
    <ThemeProvider
      theme={theme === "system" ? "system" : theme}
      className={cn(
        "ia-hub",
        agentDock && "ia-hub--agent",
        isMobile && "ia-hub--mobile",
        className,
      )}
    >
      <div className="ia-hub-layout">
        {!isMobile ? (
          <SideNav
            current={current}
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
            onNavigate={onNavigate}
            mobileOpen={mobileOpen}
            onMobileOpenChange={setMobileOpen}
          />
        ) : null}
        <div className={cn("ia-hub-stage", showDock && "ia-hub-with-dock")}>
          <div className={cn("ia-hub-main", showDock && "ia-hub-main-col")}>
            {isMobile ? (
              <AppBar
                title={appTitle}
                subtitle={appSubtitle}
                showBack={showBack}
                onBack={() => {
                  if (backHref) onNavigate?.(backHref);
                }}
                trailing={intentTrailing}
              />
            ) : (
              <header className="ia-topbar">
                <Button
                  variant="ghost"
                  size="sm"
                  className="ia-topbar-menu"
                  aria-label="Open navigation"
                  onClick={() => setMobileOpen(true)}
                >
                  <FacetIcon name="menu" size={16} />
                </Button>
                {crumbs}
                <div className="ia-topbar-spacer" />
                {statusLine}
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIntentOpen(true)}
                  aria-keyshortcuts="Meta+K"
                >
                  <LiveShell size={14} progress={0.55} state="idle" staticFallback />
                  <span className="ia-meta">intent</span>
                  <span className="ia-mono">⌘K</span>
                </Button>
                {agentDock ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-pressed={agentDockOpen}
                    aria-label="Toggle agent dock"
                    onClick={() => onAgentDockOpenChange?.(!agentDockOpen)}
                  >
                    <FacetIcon name="guard" size={14} />
                  </Button>
                ) : null}
                <ChainBadge />
                {onThemeChange ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Toggle theme"
                    onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
                  >
                    {theme === "dark" ? "LT" : "DK"}
                  </Button>
                ) : null}
                {walletSlot ? <div className="ia-topbar-wallet">{walletSlot}</div> : null}
              </header>
            )}
            <main className="ia-hub-content ia-hub-content--grid">{children}</main>
          </div>
          {showDock ? agentDock : null}
        </div>
      </div>

      {isMobile ? (
        <MobileTabBar current={current} onNavigate={onNavigate} />
      ) : null}

      <IntentBar
        open={intentOpen}
        onOpenChange={setIntentOpen}
        size="hero"
        className={isMobile ? "ia-intent--sheet" : undefined}
        placeholder="Ask Ianthina — scan, migrate, guard…"
        suggestions={intentSuggestions}
        mentions={intentMentions}
        slashCommands={intentSlashCommands}
        onSubmit={(value, meta) => {
          onIntentSubmit?.(value, meta);
          setIntentOpen(false);
          if (!onIntentSubmit && value.startsWith("/")) {
            const path = value.split(/\s+/)[0]?.slice(1);
            if (path) onNavigate?.(`/${path}`);
          }
        }}
        voiceEnabled
      />
    </ThemeProvider>
  );
}
