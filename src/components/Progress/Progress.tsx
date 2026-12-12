import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "../../utils/cn";

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  label?: string;
}

export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value = 0, label, ...props }, ref) => (
  <div className={cn("ia-progress", className)}>
    {label ? (
      <div className="ia-progress-meta">
        <span>{label}</span>
        <span>{Math.round(value ?? 0)}%</span>
      </div>
    ) : null}
    <ProgressPrimitive.Root
      ref={ref}
      className="ia-progress-root"
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="ia-progress-indicator"
        style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  </div>
));
Progress.displayName = "Progress";

export function Spinner({
  className,
  size = "md",
  label = "Loading",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  return (
    <span
      className={cn("ia-spinner", `ia-spinner--${size}`, className)}
      role="status"
      aria-label={label}
    />
  );
}
