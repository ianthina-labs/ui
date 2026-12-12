import * as React from "react";
import { cn } from "../../utils/cn";

export type StatNumeralVariant = "instrument" | "editorial";

export interface StatNumeralProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * `instrument` (default): Inter Display / tabular for app UI.
   * `editorial`: Host Grotesk + JetBrains Mono — landing heroes & audit reports only.
   */
  variant?: StatNumeralVariant;
  size?: "md" | "lg" | "xl" | "hero";
  children: React.ReactNode;
}

/**
 * Opt-in big numeral. Never use `editorial` as the app default —
 * Swiss display type is reserved for landing heroes and audit reports.
 */
export function StatNumeral({
  variant = "instrument",
  size = "lg",
  className,
  children,
  ...props
}: StatNumeralProps) {
  return (
    <span
      className={cn(
        "ia-stat-numeral",
        `ia-stat-numeral--${variant}`,
        `ia-stat-numeral--${size}`,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
