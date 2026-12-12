import * as React from "react";
import { cn } from "../../utils/cn";
import { FacetIcon } from "../../icons";

export interface AppBarProps {
  /** Primary title (product / page name). */
  title: string;
  /** Optional secondary line under the title. */
  subtitle?: string;
  /** Called when the back control is pressed. */
  onBack?: () => void;
  /** Show the back control (typical on sub-routes). */
  showBack?: boolean;
  /** Trailing actions (buttons, badges). */
  trailing?: React.ReactNode;
  className?: string;
}

/**
 * Compact top app bar for mobile HubShell — shell mark or back, title, trailing actions.
 * Touch targets are ≥44px.
 */
export function AppBar({
  title,
  subtitle,
  onBack,
  showBack = false,
  trailing,
  className,
}: AppBarProps) {
  return (
    <header className={cn("ia-app-bar", className)}>
      {showBack ? (
        <button
          type="button"
          className="ia-app-bar-back"
          aria-label="Back"
          onClick={onBack}
        >
          <span className="ia-app-bar-back-icon" aria-hidden>
            <FacetIcon name="chevron" size={16} />
          </span>
        </button>
      ) : (
        <span className="ia-app-bar-mark" aria-hidden>
          <FacetIcon name="account" size={26} />
        </span>
      )}
      <div className="ia-app-bar-titles">
        <h1 className="ia-app-bar-title">{title}</h1>
        {subtitle ? <p className="ia-app-bar-subtitle">{subtitle}</p> : null}
      </div>
      <div className="ia-app-bar-trailing">{trailing}</div>
    </header>
  );
}
