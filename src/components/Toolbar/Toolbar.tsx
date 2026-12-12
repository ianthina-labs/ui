import * as React from "react";
import { cn } from "../../utils/cn";

export function Toolbar({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("ia-toolbar", className)} role="toolbar" {...props}>
      {children}
    </div>
  );
}

export function ToolbarGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("ia-toolbar-group", className)} {...props} />;
}

export function ToolbarSpacer(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("ia-toolbar-spacer", props.className)} {...props} />;
}
