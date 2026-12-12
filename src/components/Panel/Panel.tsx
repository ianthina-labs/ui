import * as React from "react";
import { cn } from "../../utils/cn";

export interface PanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  ticks?: boolean;
  title?: React.ReactNode;
  meta?: React.ReactNode;
}

/** Sharp pane with optional corner crop marks. */
export function Panel({ className, ticks = true, title, meta, children, ...props }: PanelProps) {
  return (
    <div className={cn("ia-panel", ticks && "ia-panel--ticks", className)} {...props}>
      {(title || meta) && (
        <div className="ia-panel-header">
          {title ? <div className="ia-panel-title">{title}</div> : <span />}
          {meta ? <div className="ia-meta">{meta}</div> : null}
        </div>
      )}
      <div className="ia-panel-body">{children}</div>
    </div>
  );
}
