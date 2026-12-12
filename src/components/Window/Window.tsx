import * as React from "react";
import { cn } from "../../utils/cn";
import { Panel } from "../Panel";

/**
 * @deprecated Prefer `Panel` + `HubShell`. Kept as a thin pane wrapper without OS chrome.
 */
export interface WindowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  toolbar?: React.ReactNode;
  sidebar?: React.ReactNode;
  inspector?: React.ReactNode;
}

/** @deprecated No-op stub — traffic lights removed in v0.2. */
export function TrafficLights() {
  return null;
}

export function Window({
  title,
  toolbar,
  sidebar,
  inspector,
  className,
  children,
  ...props
}: WindowProps) {
  return (
    <div className={cn("ia-window", className)} {...props}>
      {(title || toolbar) && (
        <header className="ia-topbar ia-window-top">
          <div className="ia-panel-title">{title}</div>
          <div className="ia-topbar-spacer" />
          {toolbar}
        </header>
      )}
      <div className="ia-window-body">
        {sidebar}
        <main className="ia-window-content">{children}</main>
        {inspector}
      </div>
    </div>
  );
}

export function AppPanel(props: React.ComponentProps<typeof Panel>) {
  return <Panel {...props} />;
}
