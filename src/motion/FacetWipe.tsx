import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../utils/cn";
import { motionTokens } from "./tokens";
import { usePrefersReducedMotion } from "./hooks";

export interface FacetWipeProps {
  viewKey: string;
  children: React.ReactNode;
  className?: string;
}

/** Page/section transition: clipped facet wipe via skew + clip-path. */
export function FacetWipe({ viewKey, children, className }: FacetWipeProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={cn("ia-facet-wipe", className)}>{children}</div>;
  }

  return (
    <div className={cn("ia-facet-wipe", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={viewKey}
          initial={{ opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
          animate={{
            opacity: 1,
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            transition: { duration: motionTokens.duration.emphatic, ease: motionTokens.ease },
          }}
          exit={{
            opacity: 0,
            clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
            transition: { duration: motionTokens.duration.fast, ease: motionTokens.ease },
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
