import * as React from "react";
import { cn } from "../../utils/cn";

export interface WindowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  toolbar?: React.ReactNode;
  sidebar?: React.ReactNode;
  inspector?: React.ReactNode;
  showTrafficLights?: boolean;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
}

export function TrafficLights({
  onClose,
  onMinimize,
  onMaximize,
}: {
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
}) {
  return (
    <div className="ia-traffic" aria-hidden={!onClose && !onMinimize && !onMaximize}>
      <button type="button" className="ia-traffic-btn ia-traffic-btn--close" aria-label="Close" onClick={onClose} />
      <button type="button" className="ia-traffic-btn ia-traffic-btn--minimize" aria-label="Minimize" onClick={onMinimize} />
      <button type="button" className="ia-traffic-btn ia-traffic-btn--maximize" aria-label="Maximize" onClick={onMaximize} />
    </div>
  );
}

export function Window({
  title,
  toolbar,
  sidebar,
  inspector,
  showTrafficLights = true,
  onClose,
  onMinimize,
  onMaximize,
  className,
  children,
  ...props
}: WindowProps) {
  return (
    <div className={cn("ia-window", className)} {...props}>
      <header className="ia-titlebar">
        {showTrafficLights ? (
          <TrafficLights onClose={onClose} onMinimize={onMinimize} onMaximize={onMaximize} />
        ) : (
          <span className="ia-titlebar-spacer" />
        )}
        <div className="ia-titlebar-title">{title}</div>
        <span className="ia-titlebar-spacer" />
      </header>
      {toolbar}
      <div className="ia-window-body">
        {sidebar}
        <main className="ia-window-content">{children}</main>
        {inspector}
      </div>
    </div>
  );
}
