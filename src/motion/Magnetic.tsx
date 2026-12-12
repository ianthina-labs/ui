import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "../utils/cn";
import { motionTokens } from "./tokens";
import { usePrefersReducedMotion } from "./hooks";

export interface MagneticProps extends React.HTMLAttributes<HTMLDivElement> {
  strength?: number;
  children: React.ReactNode;
  asChild?: boolean;
}

/** Subtle pointer magnetism for primary CTAs — disabled under reduced motion. */
export function Magnetic({
  strength = 0.28,
  children,
  className,
  ...props
}: MagneticProps) {
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, motionTokens.spring);
  const sy = useSpring(y, motionTokens.spring);
  const ref = React.useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (reduced) {
    return (
      <div className={cn("ia-magnetic", className)} {...props}>
        {children}
      </div>
    );
  }

  const { onDrag: _d, onDragStart: _ds, onDragEnd: _de, ...rest } = props as React.HTMLAttributes<HTMLDivElement> & {
    onDrag?: unknown;
    onDragStart?: unknown;
    onDragEnd?: unknown;
  };

  return (
    <motion.div
      ref={ref}
      className={cn("ia-magnetic", className)}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
