export const colors = {
  primary: "#7B4EFF",
  monad: "#836EF9",
  deep: "#5B3CE2",
  mid: "#6C4CF1",
  lilac: "#A892FF",
  facet: "#B7A4FF",
  core: "#3A27A8",
  gradientStart: "#9A7BFF",
  gradientMid: "#7B4EFF",
  gradientEnd: "#4B2FC4",
  offWhite: "#F7F5FC",
  nearBlack: "#110E1C",
  ink: "#16122A",
} as const;

export const lightTheme = {
  bg: colors.offWhite,
  bgElevated: "#FFFFFF",
  bgSunken: "#EFEAF8",
  fg: colors.ink,
  fgSecondary: "rgba(22, 18, 42, 0.72)",
  fgTertiary: "rgba(22, 18, 42, 0.48)",
  border: "rgba(22, 18, 42, 0.12)",
  accent: colors.primary,
  success: "#1F9D63",
  warning: "#C98512",
  danger: "#D64545",
  info: "#3B82F6",
} as const;

export const darkTheme = {
  bg: colors.nearBlack,
  bgElevated: "#1A1628",
  bgSunken: "#0C0A14",
  fg: colors.offWhite,
  fgSecondary: "rgba(247, 245, 252, 0.72)",
  fgTertiary: "rgba(247, 245, 252, 0.48)",
  border: "rgba(247, 245, 252, 0.12)",
  accent: colors.lilac,
  success: "#34D399",
  warning: "#FBBF24",
  danger: "#F87171",
  info: "#60A5FA",
} as const;

export const typography = {
  fontDisplay: '"Outfit", ui-sans-serif, system-ui, sans-serif',
  fontUi:
    '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif',
  fontMono: 'ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace',
  scale: {
    xs: "0.6875rem",
    sm: "0.8125rem",
    md: "0.875rem",
    lg: "1rem",
    xl: "1.125rem",
    "2xl": "1.375rem",
    "3xl": "1.75rem",
    "4xl": "2.25rem",
  },
} as const;

export const radius = {
  xs: "4px",
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "20px",
  pill: "999px",
  window: "12px",
} as const;

export const spacing = {
  0: "0",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  2.5: "0.625rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
} as const;

export const shadows = {
  sm: "var(--ia-shadow-sm)",
  md: "var(--ia-shadow-md)",
  lg: "var(--ia-shadow-lg)",
  sheet: "var(--ia-shadow-sheet)",
} as const;

export const blur = {
  sm: "8px",
  md: "20px",
  lg: "40px",
  xl: "64px",
} as const;

export const motion = {
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  durationFast: "120ms",
  durationNormal: "200ms",
  durationSlow: "320ms",
} as const;

export const zIndex = {
  base: 0,
  sticky: 100,
  dropdown: 200,
  popover: 300,
  sheet: 400,
  modal: 500,
  toast: 600,
  tooltip: 700,
} as const;

export const gradients = {
  appIcon: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientMid} 48%, ${colors.gradientEnd} 100%)`,
  brand: `linear-gradient(135deg, ${colors.lilac} 0%, ${colors.primary} 50%, ${colors.deep} 100%)`,
} as const;

export const tokens = {
  colors,
  lightTheme,
  darkTheme,
  typography,
  radius,
  spacing,
  shadows,
  blur,
  motion,
  zIndex,
  gradients,
} as const;

export type IanthinaTokens = typeof tokens;
export type IanthinaColor = keyof typeof colors;
