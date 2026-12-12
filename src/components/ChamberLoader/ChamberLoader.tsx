import * as React from "react";
import { cn } from "../../utils/cn";
import { ChamberMeter } from "../ChamberMeter";

export interface ChamberLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
  label?: string;
}

/**
 * Indeterminate chamber loader — fills outward then resets.
 * Honors prefers-reduced-motion (static mid fill).
 */
export function ChamberLoader({
  size = 48,
  label = "Loading",
  className,
  ...props
}: ChamberLoaderProps) {
  const [filled, setFilled] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);
  const total = 11;

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    if (reduced) {
      setFilled(Math.floor(total / 2));
      return;
    }
    const id = window.setInterval(() => {
      setFilled((s) => (s + 1) % (total + 1));
    }, 140);
    return () => window.clearInterval(id);
  }, [reduced, total]);

  return (
    <div
      className={cn("ia-chamber-loader", className)}
      role="status"
      aria-live="polite"
      aria-label={label}
      {...props}
    >
      <ChamberMeter value={filled / total} size={size} />
      <span className="ia-sr-only">{label}</span>
    </div>
  );
}
