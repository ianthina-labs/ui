import * as React from "react";
import { cn } from "../../utils/cn";

export function Sidebar({
  className,
  children,
  width,
  ...props
}: React.HTMLAttributes<HTMLElement> & { width?: number | string }) {
  return (
    <aside
      className={cn("ia-sidebar", className)}
      style={{ width: width ?? undefined, ...props.style }}
      {...props}
    >
      {children}
    </aside>
  );
}

export interface SourceListItem {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
}

export interface SourceListProps {
  items: SourceListItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  label?: string;
}

export function SourceList({
  items,
  selectedId,
  onSelect,
  className,
  label = "Sources",
}: SourceListProps) {
  return (
    <nav className={cn("ia-source-list", className)} aria-label={label}>
      <ul>
        {items.map((item) => {
          const selected = item.id === selectedId;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={cn(
                  "ia-source-item",
                  selected && "ia-source-item--selected",
                )}
                aria-current={selected ? "page" : undefined}
                disabled={item.disabled}
                onClick={() => onSelect?.(item.id)}
              >
                {item.icon ? <span className="ia-source-icon">{item.icon}</span> : null}
                <span className="ia-source-label">{item.label}</span>
                {item.badge ? <span className="ia-source-badge">{item.badge}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
