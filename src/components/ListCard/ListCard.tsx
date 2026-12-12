import * as React from "react";
import { cn } from "../../utils/cn";

export interface ListCardProps {
  title: string;
  subtitle?: string;
  /** Right-aligned meta (status, time, amount). */
  meta?: React.ReactNode;
  /** Trailing control (chevron, badge, button). */
  trailing?: React.ReactNode;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Stacked list card for mobile table rows — title, optional subtitle/meta,
 * trailing slot, and optional detail children.
 */
export function ListCard({
  title,
  subtitle,
  meta,
  trailing,
  onClick,
  children,
  className,
}: ListCardProps) {
  const interactive = Boolean(onClick);

  if (interactive) {
    return (
      <button
        type="button"
        className={cn("ia-list-card", "ia-list-card--interactive", className)}
        onClick={onClick}
      >
        <div className="ia-list-card-row">
          <div className="ia-list-card-main">
            <div className="ia-list-card-title">{title}</div>
            {subtitle ? <div className="ia-list-card-subtitle">{subtitle}</div> : null}
          </div>
          {meta != null ? <div className="ia-list-card-meta">{meta}</div> : null}
          {trailing != null ? <div className="ia-list-card-trailing">{trailing}</div> : null}
        </div>
        {children ? <div className="ia-list-card-body">{children}</div> : null}
      </button>
    );
  }

  return (
    <div className={cn("ia-list-card", className)}>
      <div className="ia-list-card-row">
        <div className="ia-list-card-main">
          <div className="ia-list-card-title">{title}</div>
          {subtitle ? <div className="ia-list-card-subtitle">{subtitle}</div> : null}
        </div>
        {meta != null ? <div className="ia-list-card-meta">{meta}</div> : null}
        {trailing != null ? <div className="ia-list-card-trailing">{trailing}</div> : null}
      </div>
      {children ? <div className="ia-list-card-body">{children}</div> : null}
    </div>
  );
}
