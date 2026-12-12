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
    actionButton: "2px",
    connectButton: "2px",
    menuButton: "2px",
    modal: "2px",
    modalMobile: "2px",
  },
  shadows: {
    connectButton: "none",
    dialog: "0 1px 0 rgba(17, 14, 28, 0.12)",
    profileDetailsAction: "none",
    selectedOption: "0 0 0 1px " + colors.primary,
    selectedWallet: "0 0 0 1px " + colors.primary,
    walletLogo: "none",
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
    connectButton: "none",
    dialog: "0 1px 0 rgba(0, 0, 0, 0.45)",
    profileDetailsAction: "none",
    selectedOption: "0 0 0 1px " + colors.lilac,
    selectedWallet: "0 0 0 1px " + colors.lilac,
    walletLogo: "none",
  },
} as const;

export type IanthinaRainbowKitTheme = typeof ianthinaRainbowKitTheme;
