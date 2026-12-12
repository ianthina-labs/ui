import * as React from "react";
import { cn } from "../../utils/cn";

export function Inspector({
  className,
  title,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { title?: React.ReactNode }) {
  return (
    <aside className={cn("ia-inspector", className)} {...props}>
      {title ? <header className="ia-inspector-header">{title}</header> : null}
      <div className="ia-inspector-body">{children}</div>
    </aside>
  );
}

export function InspectorSection({
  title,
  children,
  className,
}: {
  title?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("ia-inspector-section", className)}>
      {title ? <h4 className="ia-inspector-section-title">{title}</h4> : null}
      {children}
    </section>
  );
}

export function InspectorRow({
  label,
  children,
}: {
  label: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="ia-inspector-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
