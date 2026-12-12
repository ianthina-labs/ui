import { colors, radius, spacing, typography, zIndex } from "./tokens";

/**
 * Tailwind v4-friendly theme map. Import tokens via CSS (`@ianthina/ui/styles.css`)
 * and optionally spread this object into your own `@theme` / config helpers.
 */
export const ianthinaTailwindTheme = {
  colors: {
    "ia-primary": colors.primary,
    "ia-monad": colors.monad,
    "ia-deep": colors.deep,
    "ia-mid": colors.mid,
    "ia-lilac": colors.lilac,
    "ia-facet": colors.facet,
    "ia-core": colors.core,
    "ia-off-white": colors.offWhite,
    "ia-near-black": colors.nearBlack,
    "ia-ink": colors.ink,
    "ia-bg": "var(--ia-bg)",
    "ia-bg-elevated": "var(--ia-bg-elevated)",
    "ia-bg-sunken": "var(--ia-bg-sunken)",
    "ia-fg": "var(--ia-fg)",
    "ia-fg-secondary": "var(--ia-fg-secondary)",
    "ia-fg-tertiary": "var(--ia-fg-tertiary)",
    "ia-border": "var(--ia-border)",
    "ia-accent": "var(--ia-accent)",
    "ia-success": "var(--ia-success)",
    "ia-warning": "var(--ia-warning)",
    "ia-danger": "var(--ia-danger)",
    "ia-info": "var(--ia-info)",
  },
  fontFamily: {
    display: typography.fontDisplay,
    ui: typography.fontUi,
    mono: typography.fontMono,
  },
  fontSize: typography.scale,
  borderRadius: radius,
  spacing,
  zIndex,
  boxShadow: {
    "ia-sm": "var(--ia-shadow-sm)",
    "ia-md": "var(--ia-shadow-md)",
    "ia-lg": "var(--ia-shadow-lg)",
    "ia-sheet": "var(--ia-shadow-sheet)",
  },
  backdropBlur: {
    "ia-sm": "var(--ia-blur-sm)",
    "ia-md": "var(--ia-blur-md)",
    "ia-lg": "var(--ia-blur-lg)",
    "ia-xl": "var(--ia-blur-xl)",
  },
  transitionTimingFunction: {
    "ia-out": "var(--ia-ease-out)",
    "ia-in-out": "var(--ia-ease-in-out)",
  },
  transitionDuration: {
    "ia-fast": "var(--ia-duration-fast)",
    "ia-normal": "var(--ia-duration-normal)",
    "ia-slow": "var(--ia-duration-slow)",
  },
} as const;

/** @deprecated Prefer `ianthinaTailwindTheme` with Tailwind v4 CSS-first config. */
export const ianthinaTailwindPreset = {
  theme: {
    extend: ianthinaTailwindTheme,
  },
} as const;

export default ianthinaTailwindPreset;
