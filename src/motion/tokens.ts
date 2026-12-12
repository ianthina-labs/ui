/** Framer-motion tokens — keep routine UI ≤ ~220ms (Rauno). */
export const motionTokens = {
  duration: {
    instant: 0.09,
    fast: 0.12,
    base: 0.16,
    emphatic: 0.22,
    deliberate: 0.36,
  },
  ease: [0.2, 0, 0, 1] as [number, number, number, number],
  spring: { type: "spring" as const, stiffness: 420, damping: 36, mass: 0.8 },
  springSoft: { type: "spring" as const, stiffness: 280, damping: 32, mass: 0.9 },
  stagger: 0.04,
};

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
