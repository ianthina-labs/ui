/**
 * RainbowKit-compatible theme object for ConnectButton / RainbowKitProvider.
 * Pass as `theme={ianthinaRainbowKitTheme}` (or light/dark variants).
 */
declare const ianthinaRainbowKitTheme: {
    readonly blurs: {
        readonly modalOverlay: "blur(8px)";
    };
    readonly colors: {
        readonly accentColor: "#7B4EFF";
        readonly accentColorForeground: "#FFFFFF";
        readonly actionButtonBorder: "transparent";
        readonly actionButtonBorderMobile: "transparent";
        readonly actionButtonSecondaryBackground: "#EFECF6";
        readonly closeButton: "#5C556B";
        readonly closeButtonBackground: "#EFECF6";
        readonly connectButtonBackground: "#7B4EFF";
        readonly connectButtonBackgroundError: "#C23B3B";
        readonly connectButtonInnerBackground: "#6C4CF1";
        readonly connectButtonText: "#FFFFFF";
        readonly connectButtonTextError: "#FFFFFF";
        readonly connectionIndicator: "#1B7F4E";
        readonly downloadBottomCardBackground: "#FFFFFF";
        readonly downloadTopCardBackground: "#F7F5FC";
        readonly error: "#C23B3B";
        readonly generalBorder: "rgba(22, 18, 42, 0.12)";
        readonly generalBorderDim: "rgba(22, 18, 42, 0.06)";
        readonly menuItemBackground: "rgba(123, 78, 255, 0.08)";
        readonly modalBackdrop: "rgba(17, 14, 28, 0.4)";
        readonly modalBackground: "#FFFFFF";
        readonly modalBorder: "rgba(22, 18, 42, 0.12)";
        readonly modalText: "#16122A";
        readonly modalTextDim: "#7A738C";
        readonly modalTextSecondary: "#5C556B";
        readonly profileAction: "#EFECF6";
        readonly profileActionHover: "rgba(123, 78, 255, 0.1)";
        readonly profileForeground: "#FFFFFF";
        readonly selectedOptionBorder: "#7B4EFF";
        readonly standby: "#9A6B12";
    };
    readonly fonts: {
        readonly body: "\"Inter\", -apple-system, BlinkMacSystemFont, \"SF Pro Text\", sans-serif";
    };
    readonly radii: {
        readonly actionButton: "2px";
        readonly connectButton: "2px";
        readonly menuButton: "2px";
        readonly modal: "2px";
        readonly modalMobile: "2px";
    };
    readonly shadows: {
        readonly connectButton: "none";
        readonly dialog: "0 1px 0 rgba(17, 14, 28, 0.12)";
        readonly profileDetailsAction: "none";
        readonly selectedOption: string;
        readonly selectedWallet: string;
        readonly walletLogo: "none";
    };
};
declare const ianthinaRainbowKitThemeDark: {
    readonly colors: {
        readonly accentColor: "#A892FF";
        readonly actionButtonSecondaryBackground: "#0A0812";
        readonly closeButton: "rgba(247, 245, 252, 0.7)";
        readonly closeButtonBackground: "#0A0812";
        readonly connectButtonBackground: "#7B4EFF";
        readonly connectButtonBackgroundError: "#F07171";
        readonly connectButtonInnerBackground: "#5B3CE2";
        readonly connectionIndicator: "#3DCF8E";
        readonly downloadBottomCardBackground: "#16122A";
        readonly downloadTopCardBackground: "#110E1C";
        readonly error: "#F07171";
        readonly generalBorder: "rgba(247, 245, 252, 0.1)";
        readonly generalBorderDim: "rgba(247, 245, 252, 0.06)";
        readonly menuItemBackground: "rgba(168, 146, 255,.1)";
        readonly modalBackdrop: "rgba(0, 0, 0, 0.55)";
        readonly modalBackground: "#16122A";
        readonly modalBorder: "rgba(247, 245, 252, 0.1)";
        readonly modalText: "#F7F5FC";
        readonly modalTextDim: "rgba(247, 245, 252, 0.45)";
        readonly modalTextSecondary: "rgba(247, 245, 252, 0.7)";
        readonly profileAction: "#0A0812";
        readonly profileActionHover: "rgba(168, 146, 255, 0.12)";
        readonly profileForeground: "#16122A";
        readonly selectedOptionBorder: "#A892FF";
        readonly standby: "#E0B34A";
        readonly accentColorForeground: "#FFFFFF";
        readonly actionButtonBorder: "transparent";
        readonly actionButtonBorderMobile: "transparent";
        readonly connectButtonText: "#FFFFFF";
        readonly connectButtonTextError: "#FFFFFF";
    };
    readonly shadows: {
        readonly connectButton: "none";
        readonly dialog: "0 1px 0 rgba(0, 0, 0, 0.45)";
        readonly profileDetailsAction: "none";
        readonly selectedOption: string;
        readonly selectedWallet: string;
        readonly walletLogo: "none";
    };
    readonly blurs: {
        readonly modalOverlay: "blur(8px)";
    };
    readonly fonts: {
        readonly body: "\"Inter\", -apple-system, BlinkMacSystemFont, \"SF Pro Text\", sans-serif";
    };
    readonly radii: {
        readonly actionButton: "2px";
        readonly connectButton: "2px";
        readonly menuButton: "2px";
        readonly modal: "2px";
        readonly modalMobile: "2px";
    };
};
type IanthinaRainbowKitTheme = typeof ianthinaRainbowKitTheme;

export { type IanthinaRainbowKitTheme, ianthinaRainbowKitTheme, ianthinaRainbowKitThemeDark };
