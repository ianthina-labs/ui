import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const badgeVariants = cva("ia-badge", {
  variants: {
    tone: {
      neutral: "ia-badge--neutral",
      accent: "ia-badge--accent",
      success: "ia-badge--success",
      warning: "ia-badge--warning",
      danger: "ia-badge--danger",
      info: "ia-badge--info",
    },
  },
  defaultVariants: { tone: "neutral" },
});

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
