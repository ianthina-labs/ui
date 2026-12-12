import * as React from "react";
import { cn } from "../../utils/cn";

export interface ChainBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  chain?: "monad" | string;
  label?: string;
}

export function ChainBadge({
  chain = "monad",
  label,
  className,
  ...props
}: ChainBadgeProps) {
  const text = label ?? (chain === "monad" ? "Monad" : chain);
  return (
    <span className={cn("ia-chain-badge", className)} {...props}>
      <span className="ia-chain-dot" aria-hidden />
      {text}
    </span>
  );
}
