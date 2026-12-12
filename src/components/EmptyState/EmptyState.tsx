import * as React from "react";
import { cn } from "../../utils/cn";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div className={cn("ia-empty", className)} {...props}>
      {icon ? <div className="ia-empty-icon">{icon}</div> : null}
      <h3 className="ia-empty-title">{title}</h3>
      {description ? <p className="ia-empty-description">{description}</p> : null}
      {action ? <div className="ia-empty-action">{action}</div> : null}
    </div>
  );
}
