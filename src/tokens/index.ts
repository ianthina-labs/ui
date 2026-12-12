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

export const neutral = {
  0: "#FFFFFF",
  50: "#F7F5FC",
  100: "#EFECF6",
  200: "#E2DEEC",
  300: "#CBC5D6",
  400: "#A59DB5",
  500: "#7A738C",
  600: "#5C556B",
  700: "#3F3A4C",
  800: "#16122A",
  900: "#110E1C",
  950: "#0A0812",
} as const;

export const violet = {
  50: "#F3EFFF",
  100: "#E5DBFF",
  200: "#C9B8FF",
  300: "#A892FF",
  400: "#8B6FFF",
  500: "#7B4EFF",
  600: "#6C4CF1",
  700: "#5B3CE2",
  800: "#4B2FC4",
  900: "#3A27A8",
  950: "#2A1A7A",
} as const;

export const lightTheme = {
  bg: neutral[50],
  bgElevated: neutral[0],
  bgSunken: neutral[100],
  fg: neutral[800],
  fgSecondary: neutral[600],
  fgTertiary: neutral[500],
  border: "rgba(22, 18, 42, 0.12)",
  accent: violet[500],
  success: "#1B7F4E",
  warning: "#9A6B12",
  danger: "#C23B3B",
  info: "#2F5FBF",
} as const;

export const darkTheme = {
  bg: neutral[900],
  bgElevated: neutral[800],
  bgSunken: neutral[950],
  fg: neutral[50],
  fgSecondary: "rgba(247, 245, 252, 0.7)",
  fgTertiary: "rgba(247, 245, 252, 0.45)",
  border: "rgba(247, 245, 252, 0.1)",
  accent: violet[400],
  success: "#3DCF8E",
  warning: "#E0B34A",
  danger: "#F07171",
  info: "#6B9BFF",
} as const;

export const typography = {
  fontDisplay: '"Outfit", "Inter", system-ui, sans-serif',
  fontUi: '"Inter", system-ui, sans-serif',
  fontMono: '"Geist Mono", "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  fontSchematic: '"IBM Plex Sans", "Inter", system-ui, sans-serif',
  fontSchematicMono: '"IBM Plex Mono", ui-monospace, monospace',
  fontEditorial: '"Host Grotesk", "Space Grotesk", system-ui, sans-serif',
  scale: {
    12: "0.75rem",
    13: "0.8125rem",
    14: "0.875rem",
    16: "1rem",
    20: "1.25rem",
    28: "1.75rem",
    40: "2.5rem",
    56: "3.5rem",
  },
} as const;

export const radius = {
  none: "0px",
  control: "2px",
  panel: "0px",
  pill: "999px",
} as const;

export const spacing = {
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
} as const;

export const shadows = {
  float: "var(--ia-shadow-float)",
} as const;

export const blur = {
  none: "0px",
} as const;

export const motion = {
  easeOut: "cubic-bezier(0.2, 0, 0, 1)",
  linear: "linear",
  duration: "120ms",
  durationFast: "120ms",
  durationSlow: "240ms",
  durationMd: "160ms",
  durationInstant: "90ms",
  durationEmphatic: "220ms",
  spring: { stiffness: 420, damping: 36, mass: 0.8 },
} as const;

export const zIndex = {
  base: 0,
  sticky: 100,
  nav: 140,
  dropdown: 200,
  popover: 300,
  sheet: 400,
  modal: 500,
  toast: 600,
  tooltip: 700,
  command: 800,
} as const;

/** Logo / app-icon only — never UI fills. */
export const gradients = {
  appIcon: `linear-gradient(135deg, ${colors.gradientStart} 0%, ${colors.gradientMid} 48%, ${colors.gradientEnd} 100%)`,
} as const;

export const tokens = {
  colors,
  neutral,
  violet,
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
