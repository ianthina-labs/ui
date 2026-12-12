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
  /** IntentBar submit from ⌘K overlay. */
  onIntentSubmit?: IntentBarProps["onSubmit"];
  intentSuggestions?: IntentBarProps["suggestions"];
  intentMentions?: IntentBarProps["mentions"];
  intentSlashCommands?: IntentBarProps["slashCommands"];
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
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [intentOpen, setIntentOpen] = React.useState(false);
  const { group, item } = findNavByPath(current);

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

  const showDock = Boolean(agentDock) && agentDockOpen;

  return (
    <ThemeProvider theme={theme === "system" ? "system" : theme} className={cn("ia-hub", agentDock && "ia-hub--agent", className)}>
      <div className="ia-hub-layout">
        <SideNav
          current={current}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          onNavigate={onNavigate}
          mobileOpen={mobileOpen}
          onMobileOpenChange={setMobileOpen}
        />
        <div className={cn(showDock ? "ia-hub-with-dock" : undefined)} style={showDock ? undefined : { display: "flex", flex: 1, minWidth: 0 }}>
          <div className={cn("ia-hub-main", showDock && "ia-hub-main-col")}>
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
              <Button variant="secondary" size="sm" onClick={() => setIntentOpen(true)} aria-keyshortcuts="Meta+K">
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
            <main className="ia-hub-content ia-hub-content--grid">{children}</main>
          </div>
          {showDock ? agentDock : null}
        </div>
      </div>
      <IntentBar
        open={intentOpen}
        onOpenChange={setIntentOpen}
        size="hero"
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
