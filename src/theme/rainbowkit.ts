import { colors, darkTheme, lightTheme } from "../tokens";

/**
 * RainbowKit-compatible theme object for ConnectButton / RainbowKitProvider.
 * Pass as `theme={ianthinaRainbowKitTheme}` (or light/dark variants).
 */
export const ianthinaRainbowKitTheme = {
  blurs: {
    modalOverlay: "blur(8px)",
  },
  colors: {
    accentColor: colors.primary,
    accentColorForeground: "#FFFFFF",
    actionButtonBorder: "transparent",
    actionButtonBorderMobile: "transparent",
    actionButtonSecondaryBackground: lightTheme.bgSunken,
    closeButton: lightTheme.fgSecondary,
    closeButtonBackground: lightTheme.bgSunken,
    connectButtonBackground: colors.primary,
    connectButtonBackgroundError: lightTheme.danger,
    connectButtonInnerBackground: colors.mid,
    connectButtonText: "#FFFFFF",
    connectButtonTextError: "#FFFFFF",
    connectionIndicator: lightTheme.success,
    downloadBottomCardBackground: lightTheme.bgElevated,
    downloadTopCardBackground: lightTheme.bg,
    error: lightTheme.danger,
    generalBorder: lightTheme.border,
    generalBorderDim: "rgba(22, 18, 42, 0.06)",
    menuItemBackground: "rgba(123, 78, 255, 0.08)",
    modalBackdrop: "rgba(17, 14, 28, 0.4)",
    modalBackground: lightTheme.bgElevated,
    modalBorder: lightTheme.border,
    modalText: lightTheme.fg,
    modalTextDim: lightTheme.fgTertiary,
    modalTextSecondary: lightTheme.fgSecondary,
    profileAction: lightTheme.bgSunken,
    profileActionHover: "rgba(123, 78, 255, 0.1)",
    profileForeground: lightTheme.bgElevated,
    selectedOptionBorder: colors.primary,
    standby: lightTheme.warning,
  },
  fonts: {
    body: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
  },
  radii: {
    actionButton: "8px",
    connectButton: "8px",
    menuButton: "8px",
    modal: "16px",
    modalMobile: "16px",
  },
  shadows: {
    connectButton: "0 1px 2px rgba(17, 14, 28, 0.12)",
    dialog: "0 24px 48px rgba(17, 14, 28, 0.18)",
    profileDetailsAction: "0 1px 2px rgba(17, 14, 28, 0.06)",
    selectedOption: "0 0 0 1px " + colors.primary,
    selectedWallet: "0 0 0 1px " + colors.primary,
    walletLogo: "0 2px 6px rgba(17, 14, 28, 0.12)",
  },
} as const;

export const ianthinaRainbowKitThemeDark = {
  ...ianthinaRainbowKitTheme,
  colors: {
    ...ianthinaRainbowKitTheme.colors,
    accentColor: colors.lilac,
    actionButtonSecondaryBackground: darkTheme.bgSunken,
    closeButton: darkTheme.fgSecondary,
    closeButtonBackground: darkTheme.bgSunken,
    connectButtonBackground: colors.primary,
    connectButtonBackgroundError: darkTheme.danger,
    connectButtonInnerBackground: colors.deep,
    connectionIndicator: darkTheme.success,
    downloadBottomCardBackground: darkTheme.bgElevated,
    downloadTopCardBackground: darkTheme.bg,
    error: darkTheme.danger,
    generalBorder: darkTheme.border,
    generalBorderDim: "rgba(247, 245, 252, 0.06)",
    menuItemBackground: "rgba(168, 146, 255,.1)",
    modalBackdrop: "rgba(0, 0, 0, 0.55)",
    modalBackground: darkTheme.bgElevated,
    modalBorder: darkTheme.border,
    modalText: darkTheme.fg,
    modalTextDim: darkTheme.fgTertiary,
    modalTextSecondary: darkTheme.fgSecondary,
    profileAction: darkTheme.bgSunken,
    profileActionHover: "rgba(168, 146, 255, 0.12)",
    profileForeground: darkTheme.bgElevated,
    selectedOptionBorder: colors.lilac,
    standby: darkTheme.warning,
  },
  shadows: {
    connectButton: "0 1px 2px rgba(0, 0, 0, 0.35)",
    dialog: "0 28px 56px rgba(0, 0, 0, 0.55)",
    profileDetailsAction: "0 1px 2px rgba(0, 0, 0, 0.35)",
    selectedOption: "0 0 0 1px " + colors.lilac,
    selectedWallet: "0 0 0 1px " + colors.lilac,
    walletLogo: "0 2px 6px rgba(0, 0, 0, 0.4)",
  },
} as const;

export type IanthinaRainbowKitTheme = typeof ianthinaRainbowKitTheme;
