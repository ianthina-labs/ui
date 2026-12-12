import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";
import { motionTokens } from "./tokens";
import { usePrefersReducedMotion } from "./hooks";

export interface StaggerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  /** When false, children render without motion wrappers. */
  animate?: boolean;
}

export function Stagger({
  children,
  delay = motionTokens.stagger,
  animate = true,
  className,
  ...props
}: StaggerProps) {
  const reduced = usePrefersReducedMotion();
  const items = React.Children.toArray(children);

  if (!animate || reduced) {
    return (
      <div className={cn("ia-stagger", className)} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div className={cn("ia-stagger", className)} {...props}>
      {items.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...motionTokens.spring, delay: i * delay }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
