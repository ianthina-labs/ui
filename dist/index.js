export { ianthinaTailwindPreset, ianthinaTailwindTheme } from './chunk-LTJE3OZW.js';
export { ianthinaRainbowKitTheme, ianthinaRainbowKitThemeDark } from './chunk-F4BITIZZ.js';
export { blur, colors, darkTheme, gradients, lightTheme, motion, radius, shadows, spacing, tokens, typography, zIndex } from './chunk-W6RQEJUI.js';
import { shellGeometry60, shellGeometry40, fittedChambers, CHAMBER_SHADES, fitPoints, pointsToPolygon, SPIRAL_B, PHI, pointsToPath, fittedOuterWall } from './chunk-W2LWLFMY.js';
export { CHAMBER_SHADES, PHI, SHELL_DEVIATION_NOTES, SPIRAL_B, fitPoints, fittedChambers, fittedOuterWall, pointsToPath, pointsToPolygon, shellGeometry, shellGeometry40, shellGeometry60 } from './chunk-W2LWLFMY.js';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import * as React19 from 'react';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import * as SelectPrimitive from '@radix-ui/react-select';
import * as Switch from '@radix-ui/react-switch';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as SliderPrimitive from '@radix-ui/react-slider';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import * as ProgressPrimitive from '@radix-ui/react-progress';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as ToastPrimitive from '@radix-ui/react-toast';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function resolveTheme(theme) {
  if (theme === "light" || theme === "dark") return theme;
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function ThemeProvider({
  theme = "system",
  className,
  children,
  ...props
}) {
  const [resolved, setResolved] = React19.useState(
    () => theme === "system" ? "light" : theme
  );
  React19.useEffect(() => {
    const apply = () => setResolved(resolveTheme(theme));
    apply();
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cn("ia-root", className),
      "data-ianthina-theme": resolved,
      ...props,
      children
    }
  );
}

// src/navigation/products.ts
var hubFacts = {
  chainId: 10143,
  chainName: "Monad Testnet",
  mldsa: "ML-DSA-44",
  fips: "FIPS 204",
  mldsaPkBytes: 1312,
  mldsaSigBytes: 2420,
  hybrid: "ECDSA + ML-DSA-44"
};
var products = [
  { id: "core", name: "Account", path: "/app", description: "Quantum-safe smart accounts on Monad.", status: "testnet", primitive: "ECDSA + ML-DSA-44", metric: "hybrid attest" },
  { id: "sunset", name: "Sunset", path: "/sunset", description: "Timed recovery and wind-down flows.", status: "testnet", primitive: "Recovery window", metric: "deadline clock" },
  { id: "scan", name: "Scan", path: "/scan", description: "Quantum exposure and scheme audit.", status: "testnet", primitive: "Scheme inventory", metric: "exposure index" },
  { id: "migrate", name: "Migrate", path: "/migrate", description: "ECDSA \u2192 hybrid account migration.", status: "testnet", primitive: "Hybrid attestation", metric: "batch readiness" },
  { id: "vault", name: "Vault", path: "/vault", description: "Treasury multisig proposal queue.", status: "testnet", primitive: "m-of-n + hybrid", metric: "queue depth" },
  { id: "guard", name: "Guard", path: "/guard", description: "AI agent wallet policy and approvals.", status: "testnet", primitive: "Policy risk", metric: "pending approvals" }
];
var navigation = [
  { id: "core", label: "Account", href: "/app", description: "Accounts and keys", status: "testnet", icon: "account", items: [
    { id: "accounts", label: "Accounts", href: "/app" },
    { id: "keys", label: "Keys", href: "/app/keys" }
  ] },
  { id: "scan", label: "Scan", href: "/scan", description: "Exposure and audit", status: "testnet", icon: "scan", items: [
    { id: "overview", label: "Overview", href: "/scan" },
    { id: "watchlist", label: "Watchlist", href: "/scan/watchlist" },
    { id: "reports", label: "Reports", href: "/scan/reports" },
    { id: "api", label: "API", href: "/scan/api" }
  ] },
  { id: "vault", label: "Vault", href: "/vault", description: "Multisig treasury", status: "testnet", icon: "vault", items: [
    { id: "vaults", label: "Vaults", href: "/vault" },
    { id: "queue", label: "Queue", href: "/vault/queue" },
    { id: "signers", label: "Signers", href: "/vault/signers" },
    { id: "policies", label: "Policies", href: "/vault/policies" }
  ] },
  { id: "guard", label: "Guard", href: "/guard", description: "Agent guardrails", status: "testnet", icon: "guard", items: [
    { id: "accounts", label: "Accounts", href: "/guard" },
    { id: "sessions", label: "Sessions", href: "/guard/sessions" },
    { id: "policies", label: "Policies", href: "/guard/policies" },
    { id: "approvals", label: "Approvals", href: "/guard/approvals" },
    { id: "kill", label: "Kill switch", href: "/guard/kill" }
  ] },
  { id: "migrate", label: "Migrate", href: "/migrate", description: "Account migration", status: "testnet", icon: "migrate", items: [
    { id: "wizard", label: "Wizard", href: "/migrate" },
    { id: "history", label: "History", href: "/migrate/history" }
  ] },
  { id: "sunset", label: "Sunset", href: "/sunset", description: "Recovery window", status: "testnet", icon: "sunset", items: [
    { id: "recovery", label: "Recovery", href: "/sunset" },
    { id: "claims", label: "Claims", href: "/sunset/claims" }
  ] }
];
var footerNav = [
  { id: "docs", label: "Docs", href: "https://docs.ianthina.xyz" },
  { id: "github", label: "GitHub", href: "https://github.com/ianthina-labs" },
  { id: "settings", label: "Settings", href: "/settings" }
];
function findNavByPath(pathname) {
  for (const group of navigation) {
    for (const item of group.items) {
      if (item.href === pathname) return { group, item };
    }
    if (group.href === pathname) return { group, item: group.items[0] };
  }
  return {};
}
function MarkPathsLight() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M66.17 287.44 L199.96 287.44 L233.83 229.15 L149.22 144.53 L66.17 287.44 Z", fill: "#A892FF" }),
    /* @__PURE__ */ jsx("path", { d: "M153.92 141.53 L238.06 225.67 L295.98 210.32 L295.98 103.89 L153.92 141.53 Z", fill: "#A08AF8" }),
    /* @__PURE__ */ jsx("path", { d: "M301.43 105.09 L301.43 210.85 L347.44 237.59 L414.33 170.69 L301.43 105.09 Z", fill: "#9781F2" }),
    /* @__PURE__ */ jsx("path", { d: "M417.34 175.39 L350.91 241.81 L363.00 287.44 L447.02 287.44 L417.34 175.39 Z", fill: "#8E79EB" }),
    /* @__PURE__ */ jsx("path", { d: "M445.83 292.89 L362.47 292.89 L341.45 329.06 L394.17 381.78 L445.83 292.89 Z", fill: "#8671E4" }),
    /* @__PURE__ */ jsx("path", { d: "M389.47 384.79 L337.23 332.54 L301.43 342.02 L301.43 408.11 L389.47 384.79 Z", fill: "#7E69DD" }),
    /* @__PURE__ */ jsx("path", { d: "M295.98 406.91 L295.98 341.49 L267.68 325.05 L226.31 366.42 L295.98 406.91 Z", fill: "#7560D7" }),
    /* @__PURE__ */ jsx("path", { d: "M223.30 361.73 L264.20 320.82 L256.81 292.89 L205.06 292.89 L223.30 361.73 Z", fill: "#6C58D0" }),
    /* @__PURE__ */ jsx("path", { d: "M206.26 287.44 L257.33 287.44 L270.12 265.43 L237.82 233.13 L206.26 287.44 Z", fill: "#6450C9" }),
    /* @__PURE__ */ jsx("path", { d: "M242.52 230.12 L274.35 261.96 L295.98 256.22 L295.98 215.96 L242.52 230.12 Z", fill: "#5C48C2" }),
    /* @__PURE__ */ jsx("path", { d: "M301.43 217.15 L301.43 256.75 L318.41 266.62 L343.45 241.57 L301.43 217.15 Z", fill: "#533FBC" }),
    /* @__PURE__ */ jsx("path", { d: "M346.46 246.27 L321.88 270.84 L326.28 287.44 L357.37 287.44 L346.46 246.27 Z", fill: "#4A37B5" }),
    /* @__PURE__ */ jsx("path", { d: "M356.17 292.89 L322.09 292.89 L316.51 271.81 L298.32 261.24 L275.32 267.33 L261.82 290.56 L269.58 319.85 L299.10 337.00 L336.26 327.16 L356.17 292.89 Z", fill: "#3A27A8" })
  ] });
}
function MarkPathsDark() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M66.17 287.44 L199.96 287.44 L233.83 229.15 L149.22 144.53 L66.17 287.44 Z", fill: "#B7A4FF" }),
    /* @__PURE__ */ jsx("path", { d: "M153.92 141.53 L238.06 225.67 L295.98 210.32 L295.98 103.89 L153.92 141.53 Z", fill: "#B09CFD" }),
    /* @__PURE__ */ jsx("path", { d: "M301.43 105.09 L301.43 210.85 L347.44 237.59 L414.33 170.69 L301.43 105.09 Z", fill: "#A994FB" }),
    /* @__PURE__ */ jsx("path", { d: "M417.34 175.39 L350.91 241.81 L363.00 287.44 L447.02 287.44 L417.34 175.39 Z", fill: "#A28CF8" }),
    /* @__PURE__ */ jsx("path", { d: "M445.83 292.89 L362.47 292.89 L341.45 329.06 L394.17 381.78 L445.83 292.89 Z", fill: "#9B84F6" }),
    /* @__PURE__ */ jsx("path", { d: "M389.47 384.79 L337.23 332.54 L301.43 342.02 L301.43 408.11 L389.47 384.79 Z", fill: "#937CF4" }),
    /* @__PURE__ */ jsx("path", { d: "M295.98 406.91 L295.98 341.49 L267.68 325.05 L226.31 366.42 L295.98 406.91 Z", fill: "#8C74F2" }),
    /* @__PURE__ */ jsx("path", { d: "M223.30 361.73 L264.20 320.82 L256.81 292.89 L205.06 292.89 L223.30 361.73 Z", fill: "#856CEF" }),
    /* @__PURE__ */ jsx("path", { d: "M206.26 287.44 L257.33 287.44 L270.12 265.43 L237.82 233.13 L206.26 287.44 Z", fill: "#7E64ED" }),
    /* @__PURE__ */ jsx("path", { d: "M242.52 230.12 L274.35 261.96 L295.98 256.22 L295.98 215.96 L242.52 230.12 Z", fill: "#775CEB" }),
    /* @__PURE__ */ jsx("path", { d: "M301.43 217.15 L301.43 256.75 L318.41 266.62 L343.45 241.57 L301.43 217.15 Z", fill: "#7054E9" }),
    /* @__PURE__ */ jsx("path", { d: "M346.46 246.27 L321.88 270.84 L326.28 287.44 L357.37 287.44 L346.46 246.27 Z", fill: "#694CE6" }),
    /* @__PURE__ */ jsx("path", { d: "M356.17 292.89 L322.09 292.89 L316.51 271.81 L298.32 261.24 L275.32 267.33 L261.82 290.56 L269.58 319.85 L299.10 337.00 L336.26 327.16 L356.17 292.89 Z", fill: "#5B3CE2" })
  ] });
}
function MarkPathsMono({ fill = "currentColor" }) {
  const d = [
    "M66.17 287.44 L199.96 287.44 L233.83 229.15 L149.22 144.53 L66.17 287.44 Z",
    "M153.92 141.53 L238.06 225.67 L295.98 210.32 L295.98 103.89 L153.92 141.53 Z",
    "M301.43 105.09 L301.43 210.85 L347.44 237.59 L414.33 170.69 L301.43 105.09 Z",
    "M417.34 175.39 L350.91 241.81 L363.00 287.44 L447.02 287.44 L417.34 175.39 Z",
    "M445.83 292.89 L362.47 292.89 L341.45 329.06 L394.17 381.78 L445.83 292.89 Z",
    "M389.47 384.79 L337.23 332.54 L301.43 342.02 L301.43 408.11 L389.47 384.79 Z",
    "M295.98 406.91 L295.98 341.49 L267.68 325.05 L226.31 366.42 L295.98 406.91 Z",
    "M223.30 361.73 L264.20 320.82 L256.81 292.89 L205.06 292.89 L223.30 361.73 Z",
    "M206.26 287.44 L257.33 287.44 L270.12 265.43 L237.82 233.13 L206.26 287.44 Z",
    "M242.52 230.12 L274.35 261.96 L295.98 256.22 L295.98 215.96 L242.52 230.12 Z",
    "M301.43 217.15 L301.43 256.75 L318.41 266.62 L343.45 241.57 L301.43 217.15 Z",
    "M346.46 246.27 L321.88 270.84 L326.28 287.44 L357.37 287.44 L346.46 246.27 Z",
    "M356.17 292.89 L322.09 292.89 L316.51 271.81 L298.32 261.24 L275.32 267.33 L261.82 290.56 L269.58 319.85 L299.10 337.00 L336.26 327.16 L356.17 292.89 Z"
  ];
  return /* @__PURE__ */ jsx(Fragment, { children: d.map((path) => /* @__PURE__ */ jsx("path", { d: path, fill }, path)) });
}
function MarkPathsSmall({
  chamber = "#7B4EFF",
  core = "#3A27A8"
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M60.07 281.77 L191.11 281.77 L245.58 210.34 L189.12 112.55 L60.07 281.77 Z", fill: chamber }),
    /* @__PURE__ */ jsx("path", { d: "M207.96 107.33 L262.77 202.28 L338.05 211.96 L385.28 130.14 L207.96 107.33 Z", fill: chamber }),
    /* @__PURE__ */ jsx("path", { d: "M399.22 143.85 L353.63 222.82 L378.25 281.77 L456.83 281.77 L399.22 143.85 Z", fill: chamber }),
    /* @__PURE__ */ jsx("path", { d: "M451.93 300.69 L376.63 300.69 L344.17 343.26 L376.61 399.45 L451.93 300.69 Z", fill: chamber }),
    /* @__PURE__ */ jsx("path", { d: "M357.77 404.67 L326.97 351.32 L282.72 345.63 L256.18 391.60 L357.77 404.67 Z", fill: chamber }),
    /* @__PURE__ */ jsx("path", { d: "M242.24 377.89 L267.14 334.77 L252.91 300.69 L210.00 300.69 L242.24 377.89 Z", fill: chamber }),
    /* @__PURE__ */ jsx("path", { d: "M214.90 281.77 L265.51 281.77 L284.30 326.76 L328.61 332.45 L361.11 289.84 L336.47 230.83 L261.13 221.14 L214.90 281.77 Z", fill: core })
  ] });
}
function useResolvedTone(tone) {
  const [resolved, setResolved] = React19.useState(
    tone === "dark" ? "dark" : "light"
  );
  React19.useEffect(() => {
    if (tone !== "auto") {
      setResolved(tone);
      return;
    }
    const root = document.documentElement;
    const read = () => {
      const attr = root.getAttribute("data-ianthina-theme");
      if (attr === "dark" || attr === "light") {
        setResolved(attr);
        return;
      }
      setResolved(
        window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      );
    };
    read();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", read);
    const observer = new MutationObserver(read);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-ianthina-theme", "class"]
    });
    return () => {
      mq.removeEventListener("change", read);
      observer.disconnect();
    };
  }, [tone]);
  return resolved;
}
function Logo({
  variant = "mark",
  appearance = "color",
  tone = "auto",
  size = 32,
  className,
  title = "Ianthina Labs",
  ...props
}) {
  const resolvedTone = useResolvedTone(tone);
  const numeric = typeof size === "number" ? size : Number.parseInt(String(size), 10) || 32;
  const useSmall = numeric > 0 && numeric < 48;
  if (variant === "wordmark") {
    return /* @__PURE__ */ jsxs(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 860 120",
        width: typeof size === "number" ? size * 3.4 : size,
        height: size,
        role: "img",
        "aria-label": title,
        className: cn("ia-logo", className),
        ...props,
        children: [
          /* @__PURE__ */ jsx("title", { children: title }),
          /* @__PURE__ */ jsx(
            "text",
            {
              x: "0",
              y: "82",
              fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif",
              fontWeight: 560,
              fontSize: "72",
              letterSpacing: "-0.012em",
              fill: appearance === "white" ? "#FFFFFF" : appearance === "violet" ? "#5B3CE2" : resolvedTone === "dark" ? "#F7F5FC" : "#16122A",
              children: "Ianthina"
            }
          ),
          /* @__PURE__ */ jsx(
            "text",
            {
              x: "390",
              y: "82",
              fontFamily: "Outfit, ui-sans-serif, system-ui, sans-serif",
              fontWeight: 400,
              fontSize: "72",
              letterSpacing: "-0.004em",
              fill: appearance === "white" ? "#FFFFFF" : appearance === "violet" ? "#5B3CE2" : resolvedTone === "dark" ? "#A892FF" : "#6C4CF1",
              children: "Labs"
            }
          )
        ]
      }
    );
  }
  if (variant === "lockup") {
    const markSize = typeof size === "number" ? size : 32;
    return /* @__PURE__ */ jsxs(
      "span",
      {
        className: cn("ia-logo-lockup", className),
        style: { display: "inline-flex", alignItems: "center", gap: markSize * 0.28 },
        role: "img",
        "aria-label": title,
        children: [
          /* @__PURE__ */ jsx(
            Logo,
            {
              variant: "mark",
              appearance,
              tone: resolvedTone,
              size: markSize,
              title: "",
              "aria-hidden": true
            }
          ),
          /* @__PURE__ */ jsx(
            Logo,
            {
              variant: "wordmark",
              appearance,
              tone: resolvedTone,
              size: markSize * 0.72,
              title: "",
              "aria-hidden": true
            }
          )
        ]
      }
    );
  }
  const monoFill = appearance === "white" ? "#FFFFFF" : appearance === "violet" ? "#5B3CE2" : "currentColor";
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512",
      width: size,
      height: size,
      role: "img",
      "aria-label": title,
      className: cn("ia-logo", className),
      ...props,
      children: [
        title ? /* @__PURE__ */ jsx("title", { children: title }) : null,
        appearance === "mono" || appearance === "white" || appearance === "violet" ? useSmall ? /* @__PURE__ */ jsx(MarkPathsSmall, { chamber: monoFill, core: monoFill }) : /* @__PURE__ */ jsx(MarkPathsMono, { fill: monoFill }) : useSmall ? /* @__PURE__ */ jsx(
          MarkPathsSmall,
          {
            chamber: resolvedTone === "dark" ? "#B7A4FF" : "#7B4EFF",
            core: resolvedTone === "dark" ? "#5B3CE2" : "#3A27A8"
          }
        ) : resolvedTone === "dark" ? /* @__PURE__ */ jsx(MarkPathsDark, {}) : /* @__PURE__ */ jsx(MarkPathsLight, {})
      ]
    }
  );
}
var buttonVariants = cva("ia-btn", {
  variants: {
    variant: {
      primary: "ia-btn--primary",
      secondary: "ia-btn--secondary",
      ghost: "ia-btn--ghost",
      destructive: "ia-btn--destructive",
      link: "ia-btn--link"
    },
    size: {
      sm: "ia-btn--sm",
      md: "ia-btn--md",
      lg: "ia-btn--lg",
      icon: "ia-btn--icon"
    }
  },
  defaultVariants: {
    variant: "primary",
    size: "md"
  }
});
var Button = React19.forwardRef(
  ({
    className,
    variant,
    size,
    asChild = false,
    loading,
    disabled,
    children,
    ...props
  }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsxs(
      Comp,
      {
        ref,
        className: cn(buttonVariants({ variant, size }), className),
        disabled: disabled || loading,
        "aria-busy": loading || void 0,
        ...props,
        children: [
          loading ? /* @__PURE__ */ jsx("span", { className: "ia-spinner ia-spinner--sm", "aria-hidden": true }) : null,
          children
        ]
      }
    );
  }
);
Button.displayName = "Button";
var TextField = React19.forwardRef(
  ({
    className,
    label,
    hint,
    error,
    size = "md",
    id,
    startAdornment,
    endAdornment,
    ...props
  }, ref) => {
    const generatedId = React19.useId();
    const inputId = id ?? generatedId;
    const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : void 0;
    return /* @__PURE__ */ jsxs("div", { className: cn("ia-field", className), children: [
      label ? /* @__PURE__ */ jsx("label", { className: "ia-label", htmlFor: inputId, children: label }) : null,
      /* @__PURE__ */ jsxs("div", { className: cn("ia-input-wrap", `ia-input-wrap--${size}`, error && "ia-input-wrap--error"), children: [
        startAdornment ? /* @__PURE__ */ jsx("span", { className: "ia-input-adornment", children: startAdornment }) : null,
        /* @__PURE__ */ jsx(
          "input",
          {
            ref,
            id: inputId,
            className: "ia-input",
            "aria-invalid": !!error || void 0,
            "aria-describedby": describedBy,
            ...props
          }
        ),
        endAdornment ? /* @__PURE__ */ jsx("span", { className: "ia-input-adornment", children: endAdornment }) : null
      ] }),
      error ? /* @__PURE__ */ jsx("p", { id: `${inputId}-error`, className: "ia-field-msg ia-field-msg--error", role: "alert", children: error }) : hint ? /* @__PURE__ */ jsx("p", { id: `${inputId}-hint`, className: "ia-field-msg", children: hint }) : null
    ] });
  }
);
TextField.displayName = "TextField";
function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select\u2026",
  label,
  disabled,
  className,
  id
}) {
  const generatedId = React19.useId();
  const selectId = id ?? generatedId;
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-field", className), children: [
    label ? /* @__PURE__ */ jsx("label", { className: "ia-label", htmlFor: selectId, children: label }) : null,
    /* @__PURE__ */ jsxs(
      SelectPrimitive.Root,
      {
        value,
        defaultValue,
        onValueChange,
        disabled,
        children: [
          /* @__PURE__ */ jsxs(SelectPrimitive.Trigger, { id: selectId, className: "ia-select-trigger", children: [
            /* @__PURE__ */ jsx(SelectPrimitive.Value, { placeholder }),
            /* @__PURE__ */ jsx(SelectPrimitive.Icon, { className: "ia-select-icon", "aria-hidden": true, children: "\u25BE" })
          ] }),
          /* @__PURE__ */ jsx(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsx(SelectPrimitive.Content, { className: "ia-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ jsx(SelectPrimitive.Viewport, { children: options.map((opt) => /* @__PURE__ */ jsx(
            SelectPrimitive.Item,
            {
              value: opt.value,
              disabled: opt.disabled,
              className: "ia-select-item",
              children: /* @__PURE__ */ jsx(SelectPrimitive.ItemText, { children: opt.label })
            },
            opt.value
          )) }) }) })
        ]
      }
    )
  ] });
}
var Toggle = React19.forwardRef(({ className, label, id, ...props }, ref) => {
  const generatedId = React19.useId();
  const switchId = id ?? generatedId;
  return /* @__PURE__ */ jsxs("label", { className: cn("ia-toggle", className), htmlFor: switchId, children: [
    /* @__PURE__ */ jsx(Switch.Root, { ref, id: switchId, className: "ia-toggle-root", ...props, children: /* @__PURE__ */ jsx(Switch.Thumb, { className: "ia-toggle-thumb" }) }),
    label ? /* @__PURE__ */ jsx("span", { className: "ia-toggle-label", children: label }) : null
  ] });
});
Toggle.displayName = "Toggle";
var Checkbox = React19.forwardRef(({ className, label, id, ...props }, ref) => {
  const generatedId = React19.useId();
  const checkboxId = id ?? generatedId;
  return /* @__PURE__ */ jsxs("label", { className: cn("ia-checkbox", className), htmlFor: checkboxId, children: [
    /* @__PURE__ */ jsx(
      CheckboxPrimitive.Root,
      {
        ref,
        id: checkboxId,
        className: "ia-checkbox-root",
        ...props,
        children: /* @__PURE__ */ jsx(CheckboxPrimitive.Indicator, { className: "ia-checkbox-indicator", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 12 12", width: "12", height: "12", "aria-hidden": true, children: /* @__PURE__ */ jsx(
          "path",
          {
            d: "M2.5 6.2 L4.8 8.5 L9.5 3.5",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.8",
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ) }) })
      }
    ),
    label ? /* @__PURE__ */ jsx("span", { className: "ia-checkbox-label", children: label }) : null
  ] });
});
Checkbox.displayName = "Checkbox";
var Slider = React19.forwardRef(({ className, label, ...props }, ref) => /* @__PURE__ */ jsxs("div", { className: cn("ia-slider", className), children: [
  label ? /* @__PURE__ */ jsx("div", { className: "ia-label", children: label }) : null,
  /* @__PURE__ */ jsxs(SliderPrimitive.Root, { ref, className: "ia-slider-root", ...props, children: [
    /* @__PURE__ */ jsx(SliderPrimitive.Track, { className: "ia-slider-track", children: /* @__PURE__ */ jsx(SliderPrimitive.Range, { className: "ia-slider-range" }) }),
    (props.value ?? props.defaultValue ?? [0]).map((_, i) => /* @__PURE__ */ jsx(SliderPrimitive.Thumb, { className: "ia-slider-thumb" }, i))
  ] })
] }));
Slider.displayName = "Slider";
function SegmentedControl({
  options,
  value,
  onChange,
  className,
  size = "md",
  "aria-label": ariaLabel = "Segmented control"
}) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      role: "tablist",
      "aria-label": ariaLabel,
      className: cn("ia-segmented", `ia-segmented--${size}`, className),
      children: options.map((opt) => {
        const selected = opt.value === value;
        return /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": selected,
            disabled: opt.disabled,
            className: cn("ia-segmented-item", selected && "ia-segmented-item--active"),
            onClick: () => onChange(opt.value),
            children: opt.label
          },
          opt.value
        );
      })
    }
  );
}
var badgeVariants = cva("ia-badge", {
  variants: {
    tone: {
      neutral: "ia-badge--neutral",
      accent: "ia-badge--accent",
      success: "ia-badge--success",
      warning: "ia-badge--warning",
      danger: "ia-badge--danger",
      info: "ia-badge--info"
    }
  },
  defaultVariants: { tone: "neutral" }
});
function Badge({ className, tone, ...props }) {
  return /* @__PURE__ */ jsx("span", { className: cn(badgeVariants({ tone }), className), ...props });
}
function Tooltip({
  content,
  children,
  side = "top",
  delayDuration = 300,
  className
}) {
  return /* @__PURE__ */ jsx(TooltipPrimitive.Provider, { delayDuration, children: /* @__PURE__ */ jsxs(TooltipPrimitive.Root, { children: [
    /* @__PURE__ */ jsx(TooltipPrimitive.Trigger, { asChild: true, children }),
    /* @__PURE__ */ jsx(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsxs(
      TooltipPrimitive.Content,
      {
        side,
        sideOffset: 6,
        className: cn("ia-tooltip", className),
        children: [
          content,
          /* @__PURE__ */ jsx(TooltipPrimitive.Arrow, { className: "ia-tooltip-arrow" })
        ]
      }
    ) })
  ] }) });
}
var Progress = React19.forwardRef(({ className, value = 0, label, ...props }, ref) => /* @__PURE__ */ jsxs("div", { className: cn("ia-progress", className), children: [
  label ? /* @__PURE__ */ jsxs("div", { className: "ia-progress-meta", children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsxs("span", { children: [
      Math.round(value ?? 0),
      "%"
    ] })
  ] }) : null,
  /* @__PURE__ */ jsx(
    ProgressPrimitive.Root,
    {
      ref,
      className: "ia-progress-root",
      value,
      ...props,
      children: /* @__PURE__ */ jsx(
        ProgressPrimitive.Indicator,
        {
          className: "ia-progress-indicator",
          style: { transform: `translateX(-${100 - (value ?? 0)}%)` }
        }
      )
    }
  )
] }));
Progress.displayName = "Progress";
function Spinner({
  className,
  size = "md",
  label = "Loading"
}) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cn("ia-spinner", `ia-spinner--${size}`, className),
      role: "status",
      "aria-label": label
    }
  );
}
var Popover = PopoverPrimitive.Root;
var PopoverTrigger = PopoverPrimitive.Trigger;
var PopoverAnchor = PopoverPrimitive.Anchor;
var PopoverContent = React19.forwardRef(({ className, align = "center", sideOffset = 6, ...props }, ref) => /* @__PURE__ */ jsx(PopoverPrimitive.Portal, { children: /* @__PURE__ */ jsx(
  PopoverPrimitive.Content,
  {
    ref,
    align,
    sideOffset,
    className: cn("ia-popover", className),
    ...props
  }
) }));
PopoverContent.displayName = "PopoverContent";
var Menu = DropdownMenu.Root;
var MenuTrigger = DropdownMenu.Trigger;
var MenuGroup = DropdownMenu.Group;
var MenuLabel = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenu.Label, { ref, className: cn("ia-menu-label", className), ...props }));
MenuLabel.displayName = "MenuLabel";
var MenuContent = React19.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenu.Portal, { children: /* @__PURE__ */ jsx(
  DropdownMenu.Content,
  {
    ref,
    sideOffset,
    className: cn("ia-menu", className),
    ...props
  }
) }));
MenuContent.displayName = "MenuContent";
var MenuItem = React19.forwardRef(({ className, inset, destructive, ...props }, ref) => /* @__PURE__ */ jsx(
  DropdownMenu.Item,
  {
    ref,
    className: cn(
      "ia-menu-item",
      inset && "ia-menu-item--inset",
      destructive && "ia-menu-item--destructive",
      className
    ),
    ...props
  }
));
MenuItem.displayName = "MenuItem";
var MenuSeparator = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenu.Separator, { ref, className: cn("ia-menu-separator", className), ...props }));
MenuSeparator.displayName = "MenuSeparator";
var MenuShortcut = ({ className, ...props }) => /* @__PURE__ */ jsx("span", { className: cn("ia-menu-shortcut", className), ...props });
var ContextMenu = ContextMenuPrimitive.Root;
var ContextMenuTrigger = ContextMenuPrimitive.Trigger;
var ContextMenuGroup = ContextMenuPrimitive.Group;
var ContextMenuContent = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(ContextMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx(
  ContextMenuPrimitive.Content,
  {
    ref,
    className: cn("ia-menu", className),
    ...props
  }
) }));
ContextMenuContent.displayName = "ContextMenuContent";
var ContextMenuItem = React19.forwardRef(({ className, destructive, ...props }, ref) => /* @__PURE__ */ jsx(
  ContextMenuPrimitive.Item,
  {
    ref,
    className: cn("ia-menu-item", destructive && "ia-menu-item--destructive", className),
    ...props
  }
));
ContextMenuItem.displayName = "ContextMenuItem";
var ContextMenuSeparator = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ContextMenuPrimitive.Separator,
  {
    ref,
    className: cn("ia-menu-separator", className),
    ...props
  }
));
ContextMenuSeparator.displayName = "ContextMenuSeparator";
var Dialog = DialogPrimitive.Root;
var DialogTrigger = DialogPrimitive.Trigger;
var DialogClose = DialogPrimitive.Close;
var DialogPortal = DialogPrimitive.Portal;
var DialogOverlay = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DialogPrimitive.Overlay, { ref, className: cn("ia-overlay", className), ...props }));
DialogOverlay.displayName = "DialogOverlay";
var DialogContent = React19.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(DialogPortal, { children: [
  /* @__PURE__ */ jsx(DialogOverlay, {}),
  /* @__PURE__ */ jsx(DialogPrimitive.Content, { ref, className: cn("ia-dialog", className), ...props, children })
] }));
DialogContent.displayName = "DialogContent";
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-dialog-header", className), ...props });
}
function DialogFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-dialog-footer", className), ...props });
}
var DialogTitle = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DialogPrimitive.Title, { ref, className: cn("ia-dialog-title", className), ...props }));
DialogTitle.displayName = "DialogTitle";
var DialogDescription = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DialogPrimitive.Description,
  {
    ref,
    className: cn("ia-dialog-description", className),
    ...props
  }
));
DialogDescription.displayName = "DialogDescription";
function Alert({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "OK",
  cancelLabel = "Cancel",
  tone = "default",
  onConfirm,
  onCancel,
  className
}) {
  return /* @__PURE__ */ jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxs(DialogContent, { className: cn("ia-alert", className), "aria-describedby": void 0, children: [
    /* @__PURE__ */ jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsx(DialogTitle, { children: title }),
      description ? /* @__PURE__ */ jsx(DialogDescription, { children: description }) : null
    ] }),
    /* @__PURE__ */ jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "secondary",
          onClick: () => {
            onCancel?.();
            onOpenChange?.(false);
          },
          children: cancelLabel
        }
      ),
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: tone === "danger" ? "destructive" : "primary",
          onClick: () => {
            onConfirm?.();
            onOpenChange?.(false);
          },
          children: confirmLabel
        }
      )
    ] })
  ] }) });
}
var Sheet = DialogPrimitive.Root;
var SheetTrigger = DialogPrimitive.Trigger;
var SheetClose = DialogPrimitive.Close;
var SheetContent = React19.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(DialogPrimitive.Portal, { children: [
  /* @__PURE__ */ jsx(DialogPrimitive.Overlay, { className: "ia-overlay" }),
  /* @__PURE__ */ jsx(DialogPrimitive.Content, { ref, className: cn("ia-sheet", className), ...props, children })
] }));
SheetContent.displayName = "SheetContent";
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-sheet-header", className), ...props });
}
function SheetFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-sheet-footer", className), ...props });
}
var SheetTitle = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DialogPrimitive.Title, { ref, className: cn("ia-sheet-title", className), ...props }));
SheetTitle.displayName = "SheetTitle";
var SheetDescription = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  DialogPrimitive.Description,
  {
    ref,
    className: cn("ia-sheet-description", className),
    ...props
  }
));
SheetDescription.displayName = "SheetDescription";
var ToastProvider = ToastPrimitive.Provider;
var ToastViewport = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(ToastPrimitive.Viewport, { ref, className: cn("ia-toast-viewport", className), ...props }));
ToastViewport.displayName = "ToastViewport";
var Toast = React19.forwardRef(({ className, title, description, tone = "default", actionLabel, onAction, ...props }, ref) => /* @__PURE__ */ jsxs(
  ToastPrimitive.Root,
  {
    ref,
    className: cn("ia-toast", `ia-toast--${tone}`, className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-toast-body", children: [
        title ? /* @__PURE__ */ jsx(ToastPrimitive.Title, { className: "ia-toast-title", children: title }) : null,
        description ? /* @__PURE__ */ jsx(ToastPrimitive.Description, { className: "ia-toast-description", children: description }) : null
      ] }),
      actionLabel ? /* @__PURE__ */ jsx(ToastPrimitive.Action, { altText: actionLabel, asChild: true, children: /* @__PURE__ */ jsx("button", { type: "button", className: "ia-toast-action", onClick: onAction, children: actionLabel }) }) : null,
      /* @__PURE__ */ jsx(ToastPrimitive.Close, { className: "ia-toast-close", "aria-label": "Dismiss", children: "\xD7" })
    ]
  }
));
Toast.displayName = "Toast";
function NotificationBanner({
  title,
  description,
  tone = "info",
  onDismiss,
  className,
  action
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-banner", `ia-banner--${tone}`, className), role: "status", children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-banner-body", children: [
      /* @__PURE__ */ jsx("strong", { children: title }),
      description ? /* @__PURE__ */ jsx("div", { children: description }) : null
    ] }),
    action,
    onDismiss ? /* @__PURE__ */ jsx("button", { type: "button", className: "ia-toast-close", onClick: onDismiss, "aria-label": "Dismiss", children: "\xD7" }) : null
  ] });
}
var Tabs = TabsPrimitive.Root;
var TabsList = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(TabsPrimitive.List, { ref, className: cn("ia-tabs-list", className), ...props }));
TabsList.displayName = "TabsList";
var TabsTrigger = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(TabsPrimitive.Trigger, { ref, className: cn("ia-tabs-trigger", className), ...props }));
TabsTrigger.displayName = "TabsTrigger";
var TabsContent = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(TabsPrimitive.Content, { ref, className: cn("ia-tabs-content", className), ...props }));
TabsContent.displayName = "TabsContent";
function Table({
  columns,
  rows,
  rowKey,
  sortKey,
  sortDir = "asc",
  onSortChange,
  selectedKey,
  onRowClick,
  className,
  empty
}) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-table-wrap", className), children: /* @__PURE__ */ jsxs("table", { className: "ia-table", children: [
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: columns.map((col) => {
      const active = sortKey === col.key;
      return /* @__PURE__ */ jsx(
        "th",
        {
          style: { width: col.width, textAlign: col.align },
          "aria-sort": active ? sortDir === "asc" ? "ascending" : "descending" : "none",
          children: col.sortable && onSortChange ? /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: cn("ia-table-sort", active && "ia-table-sort--active"),
              onClick: () => onSortChange(
                col.key,
                active && sortDir === "asc" ? "desc" : "asc"
              ),
              children: [
                col.header,
                /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: active ? sortDir === "asc" ? " \u25B2" : " \u25BC" : "" })
              ]
            }
          ) : col.header
        },
        col.key
      );
    }) }) }),
    /* @__PURE__ */ jsx("tbody", { children: rows.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: columns.length, className: "ia-table-empty", children: empty ?? "No items" }) }) : rows.map((row) => {
      const key = rowKey(row);
      return /* @__PURE__ */ jsx(
        "tr",
        {
          "data-selected": selectedKey === key || void 0,
          className: cn(onRowClick && "ia-table-row--interactive"),
          onClick: onRowClick ? () => onRowClick(row) : void 0,
          children: columns.map((col) => {
            const label = typeof col.header === "string" || typeof col.header === "number" ? String(col.header) : col.key;
            return /* @__PURE__ */ jsx("td", { style: { textAlign: col.align }, "data-label": label, children: col.render ? col.render(row) : col.accessor?.(row) ?? null }, col.key);
          })
        },
        key
      );
    }) })
  ] }) });
}
function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-empty", className), ...props, children: [
    icon ? /* @__PURE__ */ jsx("div", { className: "ia-empty-icon", children: icon }) : null,
    /* @__PURE__ */ jsx("h3", { className: "ia-empty-title", children: title }),
    description ? /* @__PURE__ */ jsx("p", { className: "ia-empty-description", children: description }) : null,
    action ? /* @__PURE__ */ jsx("div", { className: "ia-empty-action", children: action }) : null
  ] });
}
function Skeleton({
  className,
  width,
  height = 12
}) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cn("ia-skeleton", className),
      style: { width, height },
      "aria-hidden": true
    }
  );
}
function SkeletonRows({ rows = 4 }) {
  return /* @__PURE__ */ jsx("div", { className: "ia-skeleton-rows", role: "status", "aria-label": "Loading", children: Array.from({ length: rows }).map((_, i) => /* @__PURE__ */ jsx(Skeleton, { height: 12, width: `${70 + i * 13 % 30}%` }, i)) });
}
function ErrorState({
  title = "Request failed",
  description,
  onRetry,
  className
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-error-state", className), role: "alert", children: [
    /* @__PURE__ */ jsx("p", { className: "ia-error-state-title", children: title }),
    description ? /* @__PURE__ */ jsx("p", { className: "ia-error-state-body", children: description }) : null,
    onRetry ? /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", onClick: onRetry, children: "Retry" }) }) : null
  ] });
}
function Stepper({ steps, current, className }) {
  return /* @__PURE__ */ jsx("ol", { className: cn("ia-stepper", className), "aria-label": "Progress", children: steps.map((step, index) => {
    const state = index < current ? "complete" : index === current ? "current" : "upcoming";
    return /* @__PURE__ */ jsxs("li", { className: cn("ia-step", `ia-step--${state}`), children: [
      /* @__PURE__ */ jsx("span", { className: "ia-step-index", "aria-hidden": true, children: state === "complete" ? "\u2713" : index + 1 }),
      /* @__PURE__ */ jsxs("span", { className: "ia-step-copy", children: [
        /* @__PURE__ */ jsx("span", { className: "ia-step-label", children: step.label }),
        step.description ? /* @__PURE__ */ jsx("span", { className: "ia-step-description", children: step.description }) : null
      ] })
    ] }, step.id);
  }) });
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function Countdown({
  deadline,
  label,
  onComplete,
  className,
  ...props
}) {
  const target = React19.useMemo(() => new Date(deadline).getTime(), [deadline]);
  const [now, setNow] = React19.useState(() => Date.now());
  React19.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1e3);
    return () => window.clearInterval(id);
  }, []);
  const remaining = Math.max(0, target - now);
  React19.useEffect(() => {
    if (remaining === 0) onComplete?.();
  }, [remaining, onComplete]);
  const totalSeconds = Math.floor(remaining / 1e3);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor(totalSeconds % 86400 / 3600);
  const minutes = Math.floor(totalSeconds % 3600 / 60);
  const seconds = totalSeconds % 60;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn("ia-countdown", remaining === 0 && "ia-countdown--done", className),
      role: "timer",
      "aria-live": "polite",
      ...props,
      children: [
        label ? /* @__PURE__ */ jsx("div", { className: "ia-countdown-label", children: label }) : null,
        /* @__PURE__ */ jsxs("div", { className: "ia-countdown-digits", children: [
          days > 0 ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("span", { children: [
              days,
              "d"
            ] }),
            /* @__PURE__ */ jsx("span", { className: "ia-countdown-sep", children: ":" })
          ] }) : null,
          /* @__PURE__ */ jsx("span", { children: pad(hours) }),
          /* @__PURE__ */ jsx("span", { className: "ia-countdown-sep", children: ":" }),
          /* @__PURE__ */ jsx("span", { children: pad(minutes) }),
          /* @__PURE__ */ jsx("span", { className: "ia-countdown-sep", children: ":" }),
          /* @__PURE__ */ jsx("span", { children: pad(seconds) })
        ] })
      ]
    }
  );
}
function Toolbar({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-toolbar", className), role: "toolbar", ...props, children });
}
function ToolbarGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-toolbar-group", className), ...props });
}
function ToolbarSpacer(props) {
  return /* @__PURE__ */ jsx("div", { className: cn("ia-toolbar-spacer", props.className), ...props });
}
function Sidebar({
  className,
  children,
  width,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    "aside",
    {
      className: cn("ia-sidebar", className),
      style: { width: width ?? void 0, ...props.style },
      ...props,
      children
    }
  );
}
function SourceList({
  items,
  selectedId,
  onSelect,
  className,
  label = "Sources"
}) {
  return /* @__PURE__ */ jsx("nav", { className: cn("ia-source-list", className), "aria-label": label, children: /* @__PURE__ */ jsx("ul", { children: items.map((item) => {
    const selected = item.id === selectedId;
    return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: cn(
          "ia-source-item",
          selected && "ia-source-item--selected"
        ),
        "aria-current": selected ? "page" : void 0,
        disabled: item.disabled,
        onClick: () => onSelect?.(item.id),
        children: [
          item.icon ? /* @__PURE__ */ jsx("span", { className: "ia-source-icon", children: item.icon }) : null,
          /* @__PURE__ */ jsx("span", { className: "ia-source-label", children: item.label }),
          item.badge ? /* @__PURE__ */ jsx("span", { className: "ia-source-badge", children: item.badge }) : null
        ]
      }
    ) }, item.id);
  }) }) });
}
function Inspector({
  className,
  title,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs("aside", { className: cn("ia-inspector", className), ...props, children: [
    title ? /* @__PURE__ */ jsx("header", { className: "ia-inspector-header", children: title }) : null,
    /* @__PURE__ */ jsx("div", { className: "ia-inspector-body", children })
  ] });
}
function InspectorSection({
  title,
  children,
  className
}) {
  return /* @__PURE__ */ jsxs("section", { className: cn("ia-inspector-section", className), children: [
    title ? /* @__PURE__ */ jsx("h4", { className: "ia-inspector-section-title", children: title }) : null,
    children
  ] });
}
function InspectorRow({
  label,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "ia-inspector-row", children: [
    /* @__PURE__ */ jsx("dt", { children: label }),
    /* @__PURE__ */ jsx("dd", { children })
  ] });
}
function Panel({ className, ticks = true, title, meta, children, ...props }) {
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-panel", ticks && "ia-panel--ticks", className), ...props, children: [
    (title || meta) && /* @__PURE__ */ jsxs("div", { className: "ia-panel-header", children: [
      title ? /* @__PURE__ */ jsx("div", { className: "ia-panel-title", children: title }) : /* @__PURE__ */ jsx("span", {}),
      meta ? /* @__PURE__ */ jsx("div", { className: "ia-meta", children: meta }) : null
    ] }),
    /* @__PURE__ */ jsx("div", { className: "ia-panel-body", children })
  ] });
}
function TrafficLights() {
  return null;
}
function Window({
  title,
  toolbar,
  sidebar,
  inspector,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-window", className), ...props, children: [
    (title || toolbar) && /* @__PURE__ */ jsxs("header", { className: "ia-topbar ia-window-top", children: [
      /* @__PURE__ */ jsx("div", { className: "ia-panel-title", children: title }),
      /* @__PURE__ */ jsx("div", { className: "ia-topbar-spacer" }),
      toolbar
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ia-window-body", children: [
      sidebar,
      /* @__PURE__ */ jsx("main", { className: "ia-window-content", children }),
      inspector
    ] })
  ] });
}
function AppPanel(props) {
  return /* @__PURE__ */ jsx(Panel, { ...props });
}
function Shell({
  size = 32,
  variant = "violet",
  step = "auto",
  className,
  title = "Ianthina",
  ...props
}) {
  const use60 = step === 60 || step === "auto" && size < 32;
  const geo = use60 ? shellGeometry60() : shellGeometry40();
  const { polygons } = fittedChambers(geo, 512, 36);
  const n = polygons.length;
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512",
      width: size,
      height: size,
      role: "img",
      "aria-label": title,
      className: cn("ia-shell", className),
      ...props,
      children: [
        title ? /* @__PURE__ */ jsx("title", { children: title }) : null,
        polygons.map((pts, i) => {
          if (variant === "outline") {
            return /* @__PURE__ */ jsx(
              "polygon",
              {
                points: pts,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: size < 24 ? 14 : 10,
                strokeLinejoin: "miter"
              },
              i
            );
          }
          if (variant === "mono") {
            return /* @__PURE__ */ jsx(
              "polygon",
              {
                points: pts,
                fill: "currentColor",
                stroke: "none"
              },
              i
            );
          }
          const shade = CHAMBER_SHADES[Math.min(i, CHAMBER_SHADES.length - 1)];
          const fill = CHAMBER_SHADES[Math.min(n - 1 - i, CHAMBER_SHADES.length - 1)] ?? shade;
          return /* @__PURE__ */ jsx("polygon", { points: pts, fill, stroke: "none" }, i);
        })
      ]
    }
  );
}
var PRODUCT_ALIASES = {
  core: "account",
  account: "account"
};
function productFill(kind, i, n) {
  const k = PRODUCT_ALIASES[kind] ?? kind;
  if (k === "account") {
    return { fill: i % 2 === 0 ? "#7B4EFF" : "#A892FF" };
  }
  if (k === "scan") {
    return { fill: i >= n - 3 ? "#7B4EFF" : "none" };
  }
  if (k === "vault") {
    return { fill: i < 4 ? "#7B4EFF" : "none" };
  }
  if (k === "migrate") {
    if (i === n - 1) return { fill: "#7B4EFF" };
    if (i === n - 2) return { fill: "#A892FF" };
    return { fill: "none" };
  }
  if (k === "sunset") {
    return {
      fill: i < n - 2 ? "none" : "#5B3CE2",
      strokeDasharray: i < n - 2 ? "2 2" : void 0
    };
  }
  if (k === "guard") {
    return { fill: "none", strokeWidth: 0.8 };
  }
  return { fill: "none" };
}
var UTILITIES = /* @__PURE__ */ new Set([
  "wallet",
  "sign",
  "key",
  "shield",
  "alert",
  "check",
  "copy",
  "external",
  "search",
  "settings",
  "chevron",
  "menu"
]);
function UtilityGlyph({ name }) {
  const sw = 1.5;
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: sw,
    strokeLinejoin: "miter",
    strokeLinecap: "square"
  };
  switch (name) {
    case "wallet":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("rect", { x: "4", y: "7", width: "16", height: "12", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M4 10 H20", ...common }),
        /* @__PURE__ */ jsx("rect", { x: "14", y: "12", width: "4", height: "3", ...common })
      ] });
    case "sign":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("path", { d: "M5 17 L9 7 L15 17 Z", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M7.5 13 H12.5", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M17 7 L19 9 L12 16 L10 16 L10 14 Z", ...common })
      ] });
    case "key":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("rect", { x: "4", y: "9", width: "8", height: "8", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M12 13 H20", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M17 13 V16", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M20 13 V15", ...common })
      ] });
    case "shield":
      return /* @__PURE__ */ jsx("path", { d: "M12 3 L20 6 V12 C20 16 16 20 12 21 C8 20 4 16 4 12 V6 Z", ...common });
    case "alert":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("path", { d: "M12 4 L21 19 H3 Z", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M12 10 V14", ...common }),
        /* @__PURE__ */ jsx("rect", { x: "11.25", y: "16", width: "1.5", height: "1.5", fill: "currentColor", stroke: "none" })
      ] });
    case "check":
      return /* @__PURE__ */ jsx("path", { d: "M5 12 L10 17 L19 7", ...common });
    case "copy":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("rect", { x: "8", y: "8", width: "11", height: "11", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M5 16 V5 H16", ...common })
      ] });
    case "external":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("path", { d: "M10 5 H5 V19 H19 V14", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M13 5 H19 V11", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M19 5 L11 13", ...common })
      ] });
    case "search":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("rect", { x: "5", y: "5", width: "11", height: "11", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M15 15 L20 20", ...common })
      ] });
    case "settings":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("rect", { x: "9", y: "9", width: "6", height: "6", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M12 3 V6 M12 18 V21 M3 12 H6 M18 12 H21 M5 5 L7.5 7.5 M16.5 16.5 L19 19 M19 5 L16.5 7.5 M7.5 16.5 L5 19", ...common })
      ] });
    case "chevron":
      return /* @__PURE__ */ jsx("path", { d: "M9 6 L15 12 L9 18", ...common });
    case "menu":
      return /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("path", { d: "M4 7 H20", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M4 12 H20", ...common }),
        /* @__PURE__ */ jsx("path", { d: "M4 17 H20", ...common })
      ] });
    default:
      return /* @__PURE__ */ jsx("rect", { x: "6", y: "6", width: "12", height: "12", ...common });
  }
}
function ProductGlyph({ name, size }) {
  const geo = shellGeometry60();
  const { polygons } = fittedChambers(geo, size, 1.5);
  const n = polygons.length;
  const kind = PRODUCT_ALIASES[name] ?? name;
  const outer = fittedOuterWall(geo, size, 1.5);
  const sw = size <= 16 ? 1.6 : 1.25;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    polygons.map((pts, i) => {
      const style = productFill(kind, i, n);
      return /* @__PURE__ */ jsx(
        "polygon",
        {
          points: pts,
          fill: style.fill,
          stroke: style.fill === "none" ? "currentColor" : "var(--ia-bg, #110E1C)",
          strokeWidth: style.strokeWidth ?? sw,
          strokeLinejoin: "miter",
          strokeDasharray: style.strokeDasharray
        },
        i
      );
    }),
    kind === "guard" ? /* @__PURE__ */ jsx(
      "polyline",
      {
        points: outer,
        fill: "none",
        stroke: "#7B4EFF",
        strokeWidth: size <= 16 ? 2.4 : 2.2,
        strokeLinejoin: "miter"
      }
    ) : null,
    kind === "scan" ? /* @__PURE__ */ jsx("polyline", { points: outer, fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinejoin: "miter" }) : null
  ] });
}
function FacetIcon({
  name,
  size = 20,
  className,
  title,
  ...props
}) {
  const isUtil = UTILITIES.has(name);
  const label = title ?? name;
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: isUtil ? "0 0 24 24" : `0 0 ${size} ${size}`,
      width: size,
      height: size,
      role: "img",
      "aria-label": label,
      className: cn("ia-facet-icon", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("title", { children: label }),
        isUtil ? /* @__PURE__ */ jsx(UtilityGlyph, { name, size }) : /* @__PURE__ */ jsx(ProductGlyph, { name, size })
      ]
    }
  );
}
function ChainBadge({
  chain = "monad",
  label,
  className,
  ...props
}) {
  const text = label ?? (chain === "monad" ? "Monad" : chain);
  return /* @__PURE__ */ jsxs("span", { className: cn("ia-chain-badge", className), ...props, children: [
    /* @__PURE__ */ jsx("span", { className: "ia-chain-dot", "aria-hidden": true }),
    text
  ] });
}
function isActive(pathname, href) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(href + "/");
}
function SideNav({
  current = "/",
  collapsed = false,
  onCollapsedChange,
  onNavigate,
  walletSlot,
  className,
  mobileOpen,
  onMobileOpenChange
}) {
  const [openGroups, setOpenGroups] = React19.useState(() => {
    const init = {};
    for (const g of navigation) {
      init[g.id] = g.items.some((i) => isActive(current, i.href)) || isActive(current, g.href);
    }
    return init;
  });
  function toggleGroup(id) {
    setOpenGroups((s) => ({ ...s, [id]: !s[id] }));
  }
  function nav(href) {
    onNavigate?.(href);
    onMobileOpenChange?.(false);
  }
  const body = /* @__PURE__ */ jsxs(
    "aside",
    {
      className: cn("ia-sidenav", collapsed && "ia-sidenav--collapsed", className),
      "aria-label": "Product navigation",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ia-sidenav-brand", children: [
          /* @__PURE__ */ jsxs("button", { type: "button", className: "ia-sidenav-brand-btn", onClick: () => nav("/"), "aria-label": "Ianthina Hub", children: [
            /* @__PURE__ */ jsx(Shell, { size: collapsed ? 20 : 22 }),
            !collapsed ? /* @__PURE__ */ jsxs("span", { className: "ia-sidenav-wordmark", children: [
              /* @__PURE__ */ jsx("span", { className: "ia-sidenav-word-ianthina", children: "Ianthina" }),
              /* @__PURE__ */ jsx("span", { className: "ia-sidenav-word-labs", children: "Labs" })
            ] }) : null
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "ia-sidenav-collapse",
              "aria-label": collapsed ? "Expand navigation" : "Collapse navigation",
              onClick: () => onCollapsedChange?.(!collapsed),
              children: /* @__PURE__ */ jsx(FacetIcon, { name: "chevron", size: 14, className: collapsed ? void 0 : "ia-rotate-180" })
            }
          )
        ] }),
        /* @__PURE__ */ jsx("nav", { className: "ia-sidenav-scroll", children: navigation.map((group) => /* @__PURE__ */ jsx(
          SideNavGroup,
          {
            group,
            current,
            collapsed,
            open: !!openGroups[group.id],
            onToggle: () => toggleGroup(group.id),
            onNavigate: nav
          },
          group.id
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "ia-sidenav-footer", children: [
          footerNav.map((item) => /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: cn("ia-sidenav-link", isActive(current, item.href) && "ia-sidenav-link--active"),
              title: item.label,
              onClick: () => nav(item.href),
              children: !collapsed ? item.label : item.label.slice(0, 1)
            },
            item.id
          )),
          /* @__PURE__ */ jsxs("div", { className: "ia-sidenav-env", children: [
            !collapsed ? /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx("span", { className: "ia-meta", children: "environment" }),
              /* @__PURE__ */ jsx(ChainBadge, {})
            ] }) : /* @__PURE__ */ jsx("span", { className: "ia-status-dot ia-status-dot--testnet", title: "testnet" }),
            walletSlot
          ] })
        ] })
      ]
    }
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "ia-sidenav-desktop", children: body }),
    mobileOpen ? /* @__PURE__ */ jsxs("div", { className: "ia-sidenav-mobile", children: [
      /* @__PURE__ */ jsx("button", { type: "button", className: "ia-overlay", "aria-label": "Close navigation", onClick: () => onMobileOpenChange?.(false) }),
      /* @__PURE__ */ jsx("div", { className: "ia-sidenav-mobile-panel", children: body })
    ] }) : null
  ] });
}
function SideNavGroup({
  group,
  current,
  collapsed,
  open,
  onToggle,
  onNavigate
}) {
  const groupActive = group.items.some((i) => isActive(current, i.href)) || isActive(current, group.href);
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-sidenav-group", groupActive && "ia-sidenav-group--active"), children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: cn("ia-sidenav-group-btn", groupActive && "ia-sidenav-group-btn--active"),
        "aria-expanded": collapsed ? void 0 : open,
        title: group.label,
        onClick: () => {
          if (collapsed) onNavigate(group.href);
          else onToggle();
        },
        children: [
          /* @__PURE__ */ jsx(FacetIcon, { name: group.icon, size: 16, className: "ia-sidenav-icon" }),
          !collapsed ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("span", { className: "ia-sidenav-group-label", children: group.label }),
            /* @__PURE__ */ jsx("span", { className: "ia-sidenav-count ia-mono", children: group.items.length })
          ] }) : null
        ]
      }
    ),
    !collapsed && open ? /* @__PURE__ */ jsx("ul", { className: "ia-sidenav-sub", children: group.items.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: cn("ia-sidenav-sub-link", isActive(current, item.href) && "ia-sidenav-sub-link--active"),
        onClick: () => onNavigate(item.href),
        children: item.label
      }
    ) }, item.id)) }) : null
  ] });
}
function usePrefersReducedMotion() {
  const framerReduced = useReducedMotion();
  const [cssReduced, setCssReduced] = React19.useState(false);
  React19.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCssReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return Boolean(framerReduced || cssReduced);
}
function parseActiveToken(value) {
  const at = value.lastIndexOf("@");
  const slash = value.lastIndexOf("/");
  const lastSpace = Math.max(value.lastIndexOf(" "), value.lastIndexOf("\n"));
  if (slash > lastSpace && slash >= 0 && (at < 0 || slash > at)) {
    return { mode: "slash", query: value.slice(slash + 1), start: slash };
  }
  if (at > lastSpace && at >= 0) {
    return { mode: "mention", query: value.slice(at + 1), start: at };
  }
  if (value.startsWith("/") && !value.includes(" ")) {
    return { mode: "slash", query: value.slice(1), start: 0 };
  }
  return { mode: null, query: "", start: -1 };
}
function MicIcon() {
  return /* @__PURE__ */ jsxs("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx("rect", { x: "5.5", y: "1.5", width: "5", height: "8", rx: "2", stroke: "currentColor", strokeWidth: "1.25" }),
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.5",
        stroke: "currentColor",
        strokeWidth: "1.25",
        strokeLinecap: "square"
      }
    )
  ] });
}
function IntentBar({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  suggestions = [],
  mentions = [],
  slashCommands = [],
  streaming = false,
  placeholder = "Describe an intent\u2026",
  voiceEnabled = false,
  onVoiceClick,
  open,
  onOpenChange,
  className,
  size = "hero"
}) {
  const isControlled = valueProp !== void 0;
  const [internal, setInternal] = React19.useState(defaultValue);
  const value = isControlled ? valueProp : internal;
  const reducedMotion = usePrefersReducedMotion();
  const inputRef = React19.useRef(null);
  const listId = React19.useId();
  const [activeIndex, setActiveIndex] = React19.useState(0);
  const [menuOpen, setMenuOpen] = React19.useState(false);
  const setValue = React19.useCallback(
    (next) => {
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange]
  );
  const token = React19.useMemo(() => parseActiveToken(value), [value]);
  const filteredSlash = React19.useMemo(() => {
    const q = token.query.toLowerCase();
    return slashCommands.filter(
      (c) => !q || c.label.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q)
    );
  }, [slashCommands, token.query]);
  const filteredMentions = React19.useMemo(() => {
    const q = token.query.toLowerCase();
    return mentions.filter(
      (m) => !q || m.label.toLowerCase().includes(q) || m.value.toLowerCase().includes(q) || m.kind.toLowerCase().includes(q)
    );
  }, [mentions, token.query]);
  const menuMode = token.mode === "slash" && filteredSlash.length > 0 ? "slash" : token.mode === "mention" && filteredMentions.length > 0 ? "mention" : null;
  const menuItems = menuMode === "slash" ? filteredSlash.map((c) => ({
    id: c.id,
    label: c.label,
    description: c.description,
    kind: "slash"
  })) : menuMode === "mention" ? filteredMentions.map((m) => ({
    id: m.id,
    label: m.label,
    description: `${m.kind} \xB7 ${m.value}`,
    kind: "mention",
    mention: m
  })) : [];
  const showMenu = menuOpen && menuMode !== null && menuItems.length > 0;
  React19.useEffect(() => {
    setActiveIndex(0);
    setMenuOpen(menuMode !== null);
  }, [menuMode, value]);
  const closeMenus = React19.useCallback(() => {
    setMenuOpen(false);
  }, []);
  const applySlash = React19.useCallback(
    (cmd) => {
      const next = `/${cmd.label} `;
      setValue(next);
      closeMenus();
      inputRef.current?.focus();
    },
    [closeMenus, setValue]
  );
  const applyMention = React19.useCallback(
    (mention) => {
      const before = value.slice(0, token.start);
      const next = `${before}@${mention.label} `;
      setValue(next);
      closeMenus();
      inputRef.current?.focus();
    },
    [closeMenus, setValue, token.start, value]
  );
  const collectMentionsInValue = React19.useCallback(() => {
    return mentions.filter(
      (m) => value.includes(`@${m.label}`) || value.includes(m.value)
    );
  }, [mentions, value]);
  const submit = React19.useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || streaming) return;
    const slash = trimmed.startsWith("/") && !trimmed.slice(1).includes(" ") ? trimmed.slice(1) : trimmed.startsWith("/") ? trimmed.slice(1).split(/\s+/)[0] : void 0;
    onSubmit?.(trimmed, { mentions: collectMentionsInValue(), slash });
  }, [collectMentionsInValue, onSubmit, streaming, value]);
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      if (showMenu) {
        e.preventDefault();
        closeMenus();
        return;
      }
      if (open) {
        e.preventDefault();
        onOpenChange?.(false);
      }
      return;
    }
    if (showMenu) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, menuItems.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const item = menuItems[activeIndex];
        if (!item) return;
        if (item.kind === "slash") {
          const cmd = filteredSlash.find((c) => c.id === item.id);
          if (cmd) applySlash(cmd);
        } else if (item.kind === "mention" && "mention" in item && item.mention) {
          applyMention(item.mention);
        }
        return;
      }
      if (e.key === "Tab" && menuItems[activeIndex]) {
        e.preventDefault();
        const item = menuItems[activeIndex];
        if (item.kind === "slash") {
          const cmd = filteredSlash.find((c) => c.id === item.id);
          if (cmd) applySlash(cmd);
        } else if (item.kind === "mention" && "mention" in item && item.mention) {
          applyMention(item.mention);
        }
        return;
      }
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };
  const dialogMode = open !== void 0;
  const visible = !dialogMode || open;
  if (!visible) return null;
  const motionProps = reducedMotion ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0 } } : {
    initial: { opacity: 0, y: 4 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 2 },
    transition: { duration: 0.14 }
  };
  const bar = /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn(
        "ia-intent",
        `ia-intent--${size}`,
        streaming && "ia-intent--streaming",
        dialogMode && "ia-intent--dialog",
        className
      ),
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ia-intent-shell", children: [
          /* @__PURE__ */ jsxs("div", { className: cn("ia-intent-input-wrap", streaming && "ia-intent-input-wrap--streaming"), children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                ref: inputRef,
                className: "ia-intent-input",
                role: "combobox",
                "aria-expanded": showMenu,
                "aria-controls": showMenu ? listId : void 0,
                "aria-autocomplete": "list",
                "aria-activedescendant": showMenu && menuItems[activeIndex] ? `${listId}-opt-${menuItems[activeIndex].id}` : void 0,
                "aria-haspopup": "listbox",
                value,
                placeholder,
                disabled: streaming,
                onChange: (e) => setValue(e.target.value),
                onKeyDown,
                onFocus: () => {
                  if (menuMode) setMenuOpen(true);
                }
              }
            ),
            voiceEnabled ? /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "ia-intent-mic",
                onClick: onVoiceClick,
                "aria-label": "Voice input",
                disabled: streaming,
                children: /* @__PURE__ */ jsx(MicIcon, {})
              }
            ) : null,
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                size: size === "compact" ? "sm" : "md",
                className: "ia-intent-submit",
                onClick: submit,
                disabled: streaming || !value.trim(),
                loading: streaming,
                children: "Run"
              }
            )
          ] }),
          /* @__PURE__ */ jsx(AnimatePresence, { children: showMenu ? /* @__PURE__ */ jsx(
            motion.ul,
            {
              id: listId,
              role: "listbox",
              "aria-label": menuMode === "slash" ? "Slash commands" : "Mentions",
              className: "ia-intent-menu",
              ...motionProps,
              children: menuItems.map((item, i) => /* @__PURE__ */ jsx("li", { role: "presentation", children: /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  id: `${listId}-opt-${item.id}`,
                  role: "option",
                  "aria-selected": i === activeIndex,
                  className: cn(
                    "ia-intent-menu-item",
                    i === activeIndex && "ia-intent-menu-item--active"
                  ),
                  onMouseEnter: () => setActiveIndex(i),
                  onClick: () => {
                    if (item.kind === "slash") {
                      const cmd = filteredSlash.find((c) => c.id === item.id);
                      if (cmd) applySlash(cmd);
                    } else if (item.kind === "mention" && "mention" in item && item.mention) {
                      applyMention(item.mention);
                    }
                  },
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "ia-intent-menu-label", children: item.kind === "slash" ? `/${item.label}` : `@${item.label}` }),
                    item.description ? /* @__PURE__ */ jsx("span", { className: "ia-intent-menu-desc", children: item.description }) : null
                  ]
                }
              ) }, item.id))
            },
            menuMode
          ) : null })
        ] }),
        suggestions.length > 0 ? /* @__PURE__ */ jsx("div", { className: "ia-intent-suggestions", "aria-label": "Suggestions", children: suggestions.map((s) => /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "ia-intent-chip",
            disabled: streaming,
            title: s.description,
            onClick: () => {
              setValue(s.label);
              inputRef.current?.focus();
            },
            children: [
              s.icon ? /* @__PURE__ */ jsx("span", { className: "ia-intent-chip-icon", children: s.icon }) : null,
              /* @__PURE__ */ jsx("span", { children: s.label })
            ]
          },
          s.id
        )) }) : null,
        streaming ? /* @__PURE__ */ jsxs("div", { className: "ia-intent-stream", role: "status", "aria-live": "polite", children: [
          /* @__PURE__ */ jsx("span", { className: "ia-intent-stream-bar", "aria-hidden": true }),
          /* @__PURE__ */ jsx("span", { className: "ia-sr-only", children: "Streaming response" })
        ] }) : null
      ]
    }
  );
  if (!dialogMode) return bar;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn(
        "ia-intent-root",
        className?.includes("ia-intent--sheet") && "ia-intent-root--sheet"
      ),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Intent bar",
      children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "ia-overlay",
            "aria-label": "Close",
            onClick: () => onOpenChange?.(false)
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "ia-intent-dialog-frame", children: bar })
      ]
    }
  );
}

// src/motion/tokens.ts
var motionTokens = {
  duration: {
    instant: 0.09,
    fast: 0.12,
    base: 0.16,
    emphatic: 0.22,
    deliberate: 0.36
  },
  ease: [0.2, 0, 0, 1],
  spring: { type: "spring", stiffness: 420, damping: 36, mass: 0.8 },
  springSoft: { type: "spring", stiffness: 280, damping: 32, mass: 0.9 },
  stagger: 0.04
};
function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// src/motion/hooks.ts
function usePrefersReducedMotion2() {
  const [reduced, setReduced] = React19.useState(false);
  React19.useEffect(() => {
    setReduced(prefersReducedMotion());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}
function LiveShell({
  size = 160,
  progress = 0.45,
  state = "idle",
  step = "auto",
  staticFallback = false,
  className,
  title = "Ianthina",
  ...props
}) {
  const reduced = usePrefersReducedMotion2();
  const use60 = step === 60 || step === "auto" && size < 48;
  const geo = use60 ? shellGeometry60() : shellGeometry40();
  const { polygons } = fittedChambers(geo, 512, 36);
  const n = polygons.length;
  const lit = Math.round(Math.min(1, Math.max(0, progress)) * n);
  const animate = !reduced && !staticFallback;
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512",
      width: size,
      height: size,
      role: "img",
      "aria-label": `${title} \xB7 ${state}`,
      className: cn(
        "ia-live-shell",
        animate && `ia-live-shell--${state}`,
        className
      ),
      "data-state": state,
      ...props,
      children: [
        /* @__PURE__ */ jsx("title", { children: `${title} (${state})` }),
        /* @__PURE__ */ jsx("g", { className: "ia-live-shell-body", children: polygons.map((pts, i) => {
          const on = i < lit;
          const fill = on ? CHAMBER_SHADES[Math.min(n - 1 - i, CHAMBER_SHADES.length - 1)] ?? "#7B4EFF" : "rgba(123,78,255,0.08)";
          return /* @__PURE__ */ jsx(
            "polygon",
            {
              points: pts,
              className: cn("ia-live-shell-facet", on && "ia-live-shell-facet--on"),
              fill,
              stroke: on ? "rgba(183,164,255,0.35)" : "rgba(123,78,255,0.12)",
              strokeWidth: on ? 3 : 2,
              strokeLinejoin: "miter",
              style: animate ? { animationDelay: `${i * 40}ms` } : void 0
            },
            i
          );
        }) }),
        state === "success" ? /* @__PURE__ */ jsx(
          "circle",
          {
            className: "ia-live-shell-seal",
            cx: "256",
            cy: "256",
            r: "18",
            fill: "#7B4EFF",
            opacity: "0.9"
          }
        ) : null
      ]
    }
  );
}
function ShellMesh({
  progress,
  state,
  three
}) {
  const geo = React19.useMemo(() => shellGeometry40(), []);
  const { polygons } = React19.useMemo(() => fittedChambers(geo, 2, 0.08), [geo]);
  const lit = Math.round(Math.min(1, Math.max(0, progress)) * polygons.length);
  const group = React19.useRef(null);
  React19.useEffect(() => {
    let raf = 0;
    const spin = () => {
      if (group.current) {
        const speed = state === "thinking" ? 0.012 : state === "working" ? 0.02 : 4e-3;
        group.current.rotation.y += speed;
        group.current.rotation.x = Math.sin(performance.now() / 1800) * 0.12;
      }
      raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(raf);
  }, [state]);
  return /* @__PURE__ */ jsxs("group", { ref: group, rotation: [0.4, 0.6, 0], children: [
    polygons.map((pts, i) => {
      const coords = pts.split(" ").map((p) => {
        const [x, y] = p.split(",").map(Number);
        return [(x - 256) / 180, -(y - 256) / 180, 0];
      });
      if (coords.length < 3) return null;
      const shape = new three.Shape();
      shape.moveTo(coords[0][0], coords[0][1]);
      for (let c = 1; c < coords.length; c++) shape.lineTo(coords[c][0], coords[c][1]);
      shape.closePath();
      const on = i < lit;
      const color = on ? CHAMBER_SHADES[Math.min(polygons.length - 1 - i, CHAMBER_SHADES.length - 1)] ?? "#7B4EFF" : "#1a1530";
      return /* @__PURE__ */ jsxs("mesh", { position: [0, 0, on ? 0.04 * (i % 3) : 0], children: [
        /* @__PURE__ */ jsx("extrudeGeometry", { args: [shape, { depth: on ? 0.12 : 0.04, bevelEnabled: false }] }),
        /* @__PURE__ */ jsx(
          "meshStandardMaterial",
          {
            color,
            emissive: on ? "#7B4EFF" : "#000000",
            emissiveIntensity: state === "thinking" ? 0.35 : on ? 0.15 : 0,
            roughness: 0.45,
            metalness: 0.2
          }
        )
      ] }, i);
    }),
    /* @__PURE__ */ jsx("ambientLight", { intensity: 0.55 }),
    /* @__PURE__ */ jsx("directionalLight", { position: [3, 4, 2], intensity: 1.1, color: "#c9b8ff" }),
    /* @__PURE__ */ jsx("pointLight", { position: [-2, -1, 3], intensity: 0.4, color: "#7B4EFF" })
  ] });
}
function LiveShell3D({
  size = 280,
  progress = 0.45,
  state = "idle",
  forceFallback = false,
  className,
  ...rest
}) {
  const [mods, setMods] = React19.useState(null);
  const [failed, setFailed] = React19.useState(forceFallback);
  React19.useEffect(() => {
    if (forceFallback) return;
    let cancelled = false;
    Promise.all([
      import('@react-three/fiber'),
      import('@react-three/drei'),
      import('three')
    ]).then(([fiber, drei, three]) => {
      if (!cancelled) setMods({ fiber, drei, three });
    }).catch(() => {
      if (!cancelled) setFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, [forceFallback]);
  if (failed || !mods) {
    return /* @__PURE__ */ jsx("div", { className: cn("ia-live-shell-3d ia-live-shell-3d--fallback", className), style: { width: size, height: size }, children: /* @__PURE__ */ jsx(LiveShell, { size, progress, state, ...rest }) });
  }
  const { Canvas } = mods.fiber;
  const { OrbitControls } = mods.drei;
  return /* @__PURE__ */ jsx("div", { className: cn("ia-live-shell-3d", className), style: { width: size, height: size }, children: /* @__PURE__ */ jsxs(Canvas, { camera: { position: [0, 0, 3.2], fov: 42 }, dpr: [1, 1.75], children: [
    /* @__PURE__ */ jsx("color", { attach: "background", args: ["#00000000"] }),
    /* @__PURE__ */ jsx(ShellMesh, { progress, state, three: mods.three }),
    /* @__PURE__ */ jsx(OrbitControls, { enableZoom: false, enablePan: false, autoRotate: state === "idle", autoRotateSpeed: 0.6 })
  ] }) });
}
function AppBar({
  title,
  subtitle,
  onBack,
  showBack = false,
  trailing,
  className
}) {
  return /* @__PURE__ */ jsxs("header", { className: cn("ia-app-bar", className), children: [
    showBack ? /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "ia-app-bar-back",
        "aria-label": "Back",
        onClick: onBack,
        children: /* @__PURE__ */ jsx("span", { className: "ia-app-bar-back-icon", "aria-hidden": true, children: /* @__PURE__ */ jsx(FacetIcon, { name: "chevron", size: 16 }) })
      }
    ) : /* @__PURE__ */ jsx("span", { className: "ia-app-bar-mark", "aria-hidden": true, children: /* @__PURE__ */ jsx(FacetIcon, { name: "account", size: 26 }) }),
    /* @__PURE__ */ jsxs("div", { className: "ia-app-bar-titles", children: [
      /* @__PURE__ */ jsx("h1", { className: "ia-app-bar-title", children: title }),
      subtitle ? /* @__PURE__ */ jsx("p", { className: "ia-app-bar-subtitle", children: subtitle }) : null
    ] }),
    /* @__PURE__ */ jsx("div", { className: "ia-app-bar-trailing", children: trailing })
  ] });
}
function BottomSheet({
  open,
  onOpenChange,
  title,
  children,
  footer,
  className,
  theme
}) {
  const [resolvedTheme, setResolvedTheme] = React19.useState(theme ?? "dark");
  React19.useEffect(() => {
    if (theme) {
      setResolvedTheme(theme);
      return;
    }
    const root = document.querySelector(".ia-root[data-ianthina-theme]");
    const attr = root?.getAttribute("data-ianthina-theme");
    if (attr === "light" || attr === "dark") setResolvedTheme(attr);
  }, [theme, open]);
  return /* @__PURE__ */ jsx(DialogPrimitive.Root, { open, onOpenChange, children: /* @__PURE__ */ jsxs(DialogPrimitive.Portal, { children: [
    /* @__PURE__ */ jsx(DialogPrimitive.Overlay, { className: "ia-bottom-sheet-overlay" }),
    /* @__PURE__ */ jsxs(
      DialogPrimitive.Content,
      {
        className: cn(
          "ia-root",
          "ia-bottom-sheet",
          className
        ),
        "data-ianthina-theme": resolvedTheme,
        "aria-describedby": void 0,
        children: [
          /* @__PURE__ */ jsx("div", { className: "ia-bottom-sheet-handle", "aria-hidden": true }),
          title ? /* @__PURE__ */ jsx(DialogPrimitive.Title, { className: "ia-bottom-sheet-title", children: title }) : /* @__PURE__ */ jsx(DialogPrimitive.Title, { className: "ia-sr-only", children: "Sheet" }),
          /* @__PURE__ */ jsx("div", { className: "ia-bottom-sheet-content", children }),
          footer ? /* @__PURE__ */ jsx("div", { className: "ia-bottom-sheet-footer", children: footer }) : null
        ]
      }
    )
  ] }) });
}
var PRIMARY_TABS = [
  { id: "account", label: "Account", href: "/app", icon: "account" },
  { id: "scan", label: "Scan", href: "/scan", icon: "scan" },
  { id: "migrate", label: "Migrate", href: "/migrate", icon: "migrate" },
  { id: "vault", label: "Vault", href: "/vault", icon: "vault" },
  { id: "guard", label: "Guard", href: "/guard", icon: "guard" }
];
var MORE_ITEMS = [
  { id: "sunset", label: "Sunset", href: "/sunset", icon: "sunset" },
  { id: "settings", label: "Settings", href: "/settings", icon: "settings" }
];
function matchTab(current, href) {
  if (current === href) return true;
  if (href === "/app") return current === "/app" || current.startsWith("/app/");
  return current === href || current.startsWith(`${href}/`);
}
function MobileTabBar({ current, onNavigate, className }) {
  const [moreOpen, setMoreOpen] = React19.useState(false);
  const moreActive = MORE_ITEMS.some((t) => matchTab(current, t.href));
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "nav",
      {
        className: cn("ia-mobile-tabbar", className),
        "aria-label": "Primary",
        children: [
          PRIMARY_TABS.map((tab) => {
            const active = matchTab(current, tab.href);
            return /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                className: cn("ia-mobile-tabbar-item", active && "ia-mobile-tabbar-item--active"),
                "aria-current": active ? "page" : void 0,
                onClick: () => onNavigate?.(tab.href),
                children: [
                  /* @__PURE__ */ jsx("span", { className: "ia-mobile-tabbar-icon", "aria-hidden": true, children: /* @__PURE__ */ jsx(FacetIcon, { name: tab.icon, size: 18 }) }),
                  /* @__PURE__ */ jsx("span", { className: "ia-mobile-tabbar-label", children: tab.label }),
                  active ? /* @__PURE__ */ jsx("span", { className: "ia-mobile-tabbar-mark", "aria-hidden": true }) : null
                ]
              },
              tab.id
            );
          }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: cn(
                "ia-mobile-tabbar-item",
                (moreOpen || moreActive) && "ia-mobile-tabbar-item--active"
              ),
              "aria-haspopup": "dialog",
              "aria-expanded": moreOpen,
              onClick: () => setMoreOpen(true),
              children: [
                /* @__PURE__ */ jsx("span", { className: "ia-mobile-tabbar-icon", "aria-hidden": true, children: /* @__PURE__ */ jsx(FacetIcon, { name: "menu", size: 18 }) }),
                /* @__PURE__ */ jsx("span", { className: "ia-mobile-tabbar-label", children: "More" }),
                moreActive ? /* @__PURE__ */ jsx("span", { className: "ia-mobile-tabbar-mark", "aria-hidden": true }) : null
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      BottomSheet,
      {
        open: moreOpen,
        onOpenChange: setMoreOpen,
        title: "More",
        children: /* @__PURE__ */ jsx("ul", { className: "ia-mobile-more-list", children: MORE_ITEMS.map((item) => {
          const active = matchTab(current, item.href);
          return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: cn(
                "ia-mobile-more-item",
                active && "ia-mobile-more-item--active"
              ),
              "aria-current": active ? "page" : void 0,
              onClick: () => {
                setMoreOpen(false);
                onNavigate?.(item.href);
              },
              children: [
                /* @__PURE__ */ jsx(FacetIcon, { name: item.icon, size: 18 }),
                /* @__PURE__ */ jsx("span", { children: item.label })
              ]
            }
          ) }, item.id);
        }) })
      }
    )
  ] });
}
function useIsMobile(query = "(max-width: 767px)") {
  const [mobile, setMobile] = React19.useState(false);
  React19.useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);
  return mobile;
}
function parentPath(pathname) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length <= 1) return void 0;
  return `/${parts.slice(0, -1).join("/")}`;
}
function HubShell({
  current,
  theme = "dark",
  onThemeChange,
  onNavigate,
  walletSlot,
  children,
  className,
  breadcrumb,
  statusLine,
  agentDock,
  agentDockOpen = true,
  onAgentDockOpenChange,
  onIntentSubmit,
  intentSuggestions,
  intentMentions,
  intentSlashCommands
}) {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = React19.useState(false);
  const [mobileOpen, setMobileOpen] = React19.useState(false);
  const [intentOpen, setIntentOpen] = React19.useState(false);
  const { group, item } = findNavByPath(current);
  const backHref = parentPath(current);
  const showBack = Boolean(backHref && backHref !== current);
  React19.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIntentOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const crumbs = breadcrumb ?? /* @__PURE__ */ jsxs("span", { className: "ia-breadcrumb", children: [
    /* @__PURE__ */ jsx("span", { className: "ia-meta", children: "hub" }),
    group ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { className: "ia-breadcrumb-sep", children: "/" }),
      /* @__PURE__ */ jsx("span", { children: group.label })
    ] }) : null,
    item ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx("span", { className: "ia-breadcrumb-sep", children: "/" }),
      /* @__PURE__ */ jsx("span", { className: "ia-mono", children: item.label })
    ] }) : null
  ] });
  const showDock = Boolean(agentDock) && agentDockOpen && !isMobile;
  const appTitle = group?.label ?? item?.label ?? "Ianthina";
  const appSubtitle = item && group && item.label !== group.label ? item.label : void 0;
  const intentTrailing = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Button,
      {
        variant: "ghost",
        size: "sm",
        className: "ia-app-bar-intent",
        onClick: () => setIntentOpen(true),
        "aria-label": "Open intent",
        "aria-keyshortcuts": "Meta+K",
        children: /* @__PURE__ */ jsx(FacetIcon, { name: "search", size: 18 })
      }
    ),
    walletSlot ? /* @__PURE__ */ jsx("div", { className: "ia-topbar-wallet", children: walletSlot }) : null
  ] });
  return /* @__PURE__ */ jsxs(
    ThemeProvider,
    {
      theme: theme === "system" ? "system" : theme,
      className: cn(
        "ia-hub",
        agentDock && "ia-hub--agent",
        isMobile && "ia-hub--mobile",
        className
      ),
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ia-hub-layout", children: [
          !isMobile ? /* @__PURE__ */ jsx(
            SideNav,
            {
              current,
              collapsed,
              onCollapsedChange: setCollapsed,
              onNavigate,
              mobileOpen,
              onMobileOpenChange: setMobileOpen
            }
          ) : null,
          /* @__PURE__ */ jsxs("div", { className: cn("ia-hub-stage", showDock && "ia-hub-with-dock"), children: [
            /* @__PURE__ */ jsxs("div", { className: cn("ia-hub-main", showDock && "ia-hub-main-col"), children: [
              isMobile ? /* @__PURE__ */ jsx(
                AppBar,
                {
                  title: appTitle,
                  subtitle: appSubtitle,
                  showBack,
                  onBack: () => {
                    if (backHref) onNavigate?.(backHref);
                  },
                  trailing: intentTrailing
                }
              ) : /* @__PURE__ */ jsxs("header", { className: "ia-topbar", children: [
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "ia-topbar-menu",
                    "aria-label": "Open navigation",
                    onClick: () => setMobileOpen(true),
                    children: /* @__PURE__ */ jsx(FacetIcon, { name: "menu", size: 16 })
                  }
                ),
                crumbs,
                /* @__PURE__ */ jsx("div", { className: "ia-topbar-spacer" }),
                statusLine,
                /* @__PURE__ */ jsxs(
                  Button,
                  {
                    variant: "secondary",
                    size: "sm",
                    onClick: () => setIntentOpen(true),
                    "aria-keyshortcuts": "Meta+K",
                    children: [
                      /* @__PURE__ */ jsx(LiveShell, { size: 14, progress: 0.55, state: "idle", staticFallback: true }),
                      /* @__PURE__ */ jsx("span", { className: "ia-meta", children: "intent" }),
                      /* @__PURE__ */ jsx("span", { className: "ia-mono", children: "\u2318K" })
                    ]
                  }
                ),
                agentDock ? /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    "aria-pressed": agentDockOpen,
                    "aria-label": "Toggle agent dock",
                    onClick: () => onAgentDockOpenChange?.(!agentDockOpen),
                    children: /* @__PURE__ */ jsx(FacetIcon, { name: "guard", size: 14 })
                  }
                ) : null,
                /* @__PURE__ */ jsx(ChainBadge, {}),
                onThemeChange ? /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    "aria-label": "Toggle theme",
                    onClick: () => onThemeChange(theme === "dark" ? "light" : "dark"),
                    children: theme === "dark" ? "LT" : "DK"
                  }
                ) : null,
                walletSlot ? /* @__PURE__ */ jsx("div", { className: "ia-topbar-wallet", children: walletSlot }) : null
              ] }),
              /* @__PURE__ */ jsx("main", { className: "ia-hub-content ia-hub-content--grid", children })
            ] }),
            showDock ? agentDock : null
          ] })
        ] }),
        isMobile ? /* @__PURE__ */ jsx(MobileTabBar, { current, onNavigate }) : null,
        /* @__PURE__ */ jsx(
          IntentBar,
          {
            open: intentOpen,
            onOpenChange: setIntentOpen,
            size: "hero",
            className: isMobile ? "ia-intent--sheet" : void 0,
            placeholder: "Ask Ianthina \u2014 scan, migrate, guard\u2026",
            suggestions: intentSuggestions,
            mentions: intentMentions,
            slashCommands: intentSlashCommands,
            onSubmit: (value, meta) => {
              onIntentSubmit?.(value, meta);
              setIntentOpen(false);
              if (!onIntentSubmit && value.startsWith("/")) {
                const path = value.split(/\s+/)[0]?.slice(1);
                if (path) onNavigate?.(`/${path}`);
              }
            },
            voiceEnabled: true
          }
        )
      ]
    }
  );
}
function ListCard({
  title,
  subtitle,
  meta,
  trailing,
  onClick,
  children,
  className
}) {
  const interactive = Boolean(onClick);
  if (interactive) {
    return /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: cn("ia-list-card", "ia-list-card--interactive", className),
        onClick,
        children: [
          /* @__PURE__ */ jsxs("div", { className: "ia-list-card-row", children: [
            /* @__PURE__ */ jsxs("div", { className: "ia-list-card-main", children: [
              /* @__PURE__ */ jsx("div", { className: "ia-list-card-title", children: title }),
              subtitle ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-subtitle", children: subtitle }) : null
            ] }),
            meta != null ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-meta", children: meta }) : null,
            trailing != null ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-trailing", children: trailing }) : null
          ] }),
          children ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-body", children }) : null
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-list-card", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-list-card-row", children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-list-card-main", children: [
        /* @__PURE__ */ jsx("div", { className: "ia-list-card-title", children: title }),
        subtitle ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-subtitle", children: subtitle }) : null
      ] }),
      meta != null ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-meta", children: meta }) : null,
      trailing != null ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-trailing", children: trailing }) : null
    ] }),
    children ? /* @__PURE__ */ jsx("div", { className: "ia-list-card-body", children }) : null
  ] });
}
function flatten() {
  const out = [];
  for (const g of navigation) {
    for (const item of g.items) out.push({ group: g.label, item });
  }
  for (const item of footerNav) out.push({ group: "System", item });
  return out;
}
function CommandPalette({ open, onOpenChange, onNavigate }) {
  const [q, setQ] = React19.useState("");
  const [active, setActive] = React19.useState(0);
  const entries = React19.useMemo(() => {
    const all = flatten();
    const query = q.trim().toLowerCase();
    if (!query) return all;
    return all.filter(
      (e) => e.item.label.toLowerCase().includes(query) || e.group.toLowerCase().includes(query) || e.item.href.toLowerCase().includes(query)
    );
  }, [q]);
  React19.useEffect(() => {
    if (!open) {
      setQ("");
      setActive(0);
    }
  }, [open]);
  React19.useEffect(() => {
    setActive(0);
  }, [q]);
  React19.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape" && open) onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  if (!open) return null;
  function go(href) {
    onNavigate?.(href);
    onOpenChange(false);
  }
  return /* @__PURE__ */ jsxs("div", { className: "ia-command-root", role: "dialog", "aria-modal": "true", "aria-label": "Command palette", children: [
    /* @__PURE__ */ jsx("button", { type: "button", className: "ia-overlay", "aria-label": "Close", onClick: () => onOpenChange(false) }),
    /* @__PURE__ */ jsxs("div", { className: "ia-command", children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-command-input-wrap", children: [
        /* @__PURE__ */ jsx("span", { className: "ia-meta", children: "\u2318K" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            ref: (el) => {
              el?.focus();
            },
            className: "ia-command-input",
            placeholder: "Jump to\u2026",
            value: q,
            onChange: (e) => setQ(e.target.value),
            onKeyDown: (e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((i) => Math.min(i + 1, Math.max(entries.length - 1, 0)));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter" && entries[active]) {
                go(entries[active].item.href);
              }
            }
          }
        )
      ] }),
      /* @__PURE__ */ jsx("ul", { className: "ia-command-list", children: entries.length === 0 ? /* @__PURE__ */ jsx("li", { className: "ia-command-empty", children: "No matches" }) : entries.map((e, i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: cn("ia-command-item", i === active && "ia-command-item--active"),
          onMouseEnter: () => setActive(i),
          onClick: () => go(e.item.href),
          children: [
            /* @__PURE__ */ jsx("span", { children: e.item.label }),
            /* @__PURE__ */ jsxs("span", { className: "ia-command-meta", children: [
              e.group,
              /* @__PURE__ */ jsxs("span", { className: "ia-mono", children: [
                " ",
                e.item.href
              ] })
            ] })
          ]
        }
      ) }, `${e.group}-${e.item.id}`)) })
    ] })
  ] });
}
function clamp01(n) {
  return Math.max(0, Math.min(1, n));
}
function ChamberMeter({
  value,
  score,
  size = 64,
  variant = "spiral",
  label,
  chambers,
  className,
  ...props
}) {
  const geo = shellGeometry40();
  const total = chambers ?? geo.chambers.length;
  const ratio = clamp01(
    value != null ? value : score != null ? score / 100 : 0
  );
  const filled = Math.round(ratio * total);
  if (variant === "linear") {
    return /* @__PURE__ */ jsx(
      "div",
      {
        className: cn("ia-chamber-meter ia-chamber-meter--linear", className),
        role: "meter",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(ratio * 100),
        "aria-label": label ?? "Protection",
        ...props,
        children: /* @__PURE__ */ jsx("div", { className: "ia-chamber-meter-linear-track", "aria-hidden": true, children: Array.from({ length: total }, (_, i) => /* @__PURE__ */ jsx(
          "span",
          {
            className: cn(
              "ia-chamber-meter-linear-seg",
              i < filled && "ia-chamber-meter-linear-seg--on"
            ),
            style: i < filled ? { background: CHAMBER_SHADES[Math.min(i, CHAMBER_SHADES.length - 1)] } : void 0
          },
          i
        )) })
      }
    );
  }
  const { polygons } = fittedChambers(geo, size, 3);
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cn("ia-chamber-meter", className),
      role: "meter",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(ratio * 100),
      "aria-label": label ?? "Protection",
      ...props,
      children: /* @__PURE__ */ jsx(
        "svg",
        {
          viewBox: `0 0 ${size} ${size}`,
          width: size,
          height: size,
          "aria-hidden": true,
          children: polygons.map((pts, i) => /* @__PURE__ */ jsx(
            "polygon",
            {
              points: pts,
              fill: i < filled ? CHAMBER_SHADES[Math.min(i, CHAMBER_SHADES.length - 1)] : "none",
              stroke: i < filled ? "var(--ia-bg)" : "var(--ia-border-strong)",
              strokeWidth: 1,
              strokeLinejoin: "miter"
            },
            i
          ))
        }
      )
    }
  );
}
function PlanCard({
  title,
  summary,
  beforeScore,
  afterScore,
  costLabel,
  riskLabel,
  gasLabel,
  children,
  onSimulate,
  onApprove,
  onEdit,
  simulating = false,
  className,
  footer
}) {
  const showPosture = beforeScore != null || afterScore != null;
  const showMeta = Boolean(costLabel || riskLabel || gasLabel);
  const showActions = Boolean(onSimulate || onApprove || onEdit);
  return /* @__PURE__ */ jsxs("article", { className: cn("ia-plan", className), children: [
    /* @__PURE__ */ jsxs("header", { className: "ia-plan-header", children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-plan-heading", children: [
        /* @__PURE__ */ jsx("h3", { className: "ia-plan-title", children: title }),
        summary ? /* @__PURE__ */ jsx("p", { className: "ia-plan-summary", children: summary }) : null
      ] }),
      showPosture ? /* @__PURE__ */ jsxs("div", { className: "ia-plan-posture", "aria-label": "Security posture", children: [
        /* @__PURE__ */ jsxs("div", { className: "ia-plan-posture-col", children: [
          /* @__PURE__ */ jsx("span", { className: "ia-plan-posture-label", children: "Before" }),
          beforeScore != null ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(ChamberMeter, { score: beforeScore, size: 44, variant: "spiral", label: "Before" }),
            /* @__PURE__ */ jsx("span", { className: "ia-plan-posture-score ia-mono", children: Math.round(beforeScore) })
          ] }) : /* @__PURE__ */ jsx("span", { className: "ia-plan-posture-score ia-mono", children: "\u2014" })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "ia-plan-posture-arrow", "aria-hidden": true, children: "\u2192" }),
        /* @__PURE__ */ jsxs("div", { className: "ia-plan-posture-col", children: [
          /* @__PURE__ */ jsx("span", { className: "ia-plan-posture-label", children: "After" }),
          afterScore != null ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(ChamberMeter, { score: afterScore, size: 44, variant: "spiral", label: "After" }),
            /* @__PURE__ */ jsx("span", { className: "ia-plan-posture-score ia-mono", children: Math.round(afterScore) })
          ] }) : /* @__PURE__ */ jsx("span", { className: "ia-plan-posture-score ia-mono", children: "\u2014" })
        ] })
      ] }) : null
    ] }),
    showMeta ? /* @__PURE__ */ jsxs("dl", { className: "ia-plan-meta", children: [
      costLabel ? /* @__PURE__ */ jsxs("div", { className: "ia-plan-meta-item", children: [
        /* @__PURE__ */ jsx("dt", { children: "Cost" }),
        /* @__PURE__ */ jsx("dd", { className: "ia-mono", children: costLabel })
      ] }) : null,
      riskLabel ? /* @__PURE__ */ jsxs("div", { className: "ia-plan-meta-item", children: [
        /* @__PURE__ */ jsx("dt", { children: "Risk" }),
        /* @__PURE__ */ jsx("dd", { className: "ia-mono", children: riskLabel })
      ] }) : null,
      gasLabel ? /* @__PURE__ */ jsxs("div", { className: "ia-plan-meta-item", children: [
        /* @__PURE__ */ jsx("dt", { children: "Gas" }),
        /* @__PURE__ */ jsx("dd", { className: "ia-mono", children: gasLabel })
      ] }) : null
    ] }) : null,
    children ? /* @__PURE__ */ jsx("div", { className: "ia-plan-steps", children }) : null,
    showActions || footer ? /* @__PURE__ */ jsxs("footer", { className: "ia-plan-footer", children: [
      footer,
      showActions ? /* @__PURE__ */ jsxs("div", { className: "ia-plan-actions", children: [
        onEdit ? /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: onEdit, children: "Edit" }) : null,
        onSimulate ? /* @__PURE__ */ jsx(
          Button,
          {
            type: "button",
            variant: "secondary",
            size: "sm",
            onClick: onSimulate,
            loading: simulating,
            children: "Simulate"
          }
        ) : null,
        onApprove ? /* @__PURE__ */ jsx(Button, { type: "button", variant: "primary", size: "sm", onClick: onApprove, children: "Approve & sign" }) : null
      ] }) : null
    ] }) : null
  ] });
}
var STATUS_TONE = {
  pending: "neutral",
  ready: "accent",
  running: "info",
  done: "success",
  failed: "danger"
};
var STATUS_LABEL = {
  pending: "Pending",
  ready: "Ready",
  running: "Running",
  done: "Done",
  failed: "Failed"
};
function ActionCard({
  title,
  description,
  status = "pending",
  onSimulate,
  onApprove,
  onEdit,
  simulating = false,
  className,
  children
}) {
  const busy = status === "running" || simulating;
  const locked = status === "done" || status === "failed";
  return /* @__PURE__ */ jsxs("article", { className: cn("ia-action", `ia-action--${status}`, className), children: [
    /* @__PURE__ */ jsxs("header", { className: "ia-action-header", children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-action-heading", children: [
        /* @__PURE__ */ jsx("h4", { className: "ia-action-title", children: title }),
        description ? /* @__PURE__ */ jsx("p", { className: "ia-action-desc", children: description }) : null
      ] }),
      /* @__PURE__ */ jsx(Badge, { tone: STATUS_TONE[status], className: "ia-action-status", children: STATUS_LABEL[status] })
    ] }),
    children ? /* @__PURE__ */ jsx("div", { className: "ia-action-body", children }) : null,
    /* @__PURE__ */ jsxs("div", { className: "ia-action-actions", children: [
      onEdit ? /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: onEdit, disabled: busy, children: "Edit" }) : null,
      onSimulate ? /* @__PURE__ */ jsx(
        Button,
        {
          type: "button",
          variant: "secondary",
          size: "sm",
          onClick: onSimulate,
          loading: simulating,
          disabled: locked || status === "running",
          children: "Simulate"
        }
      ) : null,
      onApprove ? /* @__PURE__ */ jsx(
        Button,
        {
          type: "button",
          variant: "primary",
          size: "sm",
          onClick: onApprove,
          disabled: busy || status === "pending" || locked,
          children: "Approve & sign"
        }
      ) : null
    ] })
  ] });
}
function AgentSnippet({
  title = "Agent twin",
  language = "json",
  code,
  className
}) {
  const [copied, setCopied] = React19.useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-snippet", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-snippet-bar", children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-snippet-meta", children: [
        /* @__PURE__ */ jsx("span", { className: "ia-snippet-title", children: title }),
        /* @__PURE__ */ jsx("span", { className: "ia-snippet-lang ia-mono", children: language })
      ] }),
      /* @__PURE__ */ jsx(Button, { type: "button", variant: "secondary", size: "sm", className: "ia-snippet-copy", onClick: copy, children: copied ? "Copied" : "Copy" })
    ] }),
    /* @__PURE__ */ jsx("pre", { className: "ia-snippet-pre", children: /* @__PURE__ */ jsx("code", { className: cn("ia-snippet-code", "ia-mono", `language-${language}`), children: code }) })
  ] });
}
function formatDuration(ms) {
  if (ms == null || Number.isNaN(ms)) return null;
  if (ms < 1e3) return `${Math.round(ms)}ms`;
  return `${(ms / 1e3).toFixed(ms < 1e4 ? 1 : 0)}s`;
}
function formatJson(value) {
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  } catch {
    return String(value);
  }
}
function hasExpandablePayload(step) {
  return step.args !== void 0 || step.result !== void 0 || Boolean(step.detail);
}
function ToolTrace({ steps, className }) {
  const [openIds, setOpenIds] = React19.useState({});
  const toggle = (id) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  return /* @__PURE__ */ jsx("ol", { className: cn("ia-tool-trace", className), "aria-label": "Tool trace", children: steps.map((step) => {
    const expandable = hasExpandablePayload(step);
    const expanded = Boolean(openIds[step.id]);
    const duration = formatDuration(step.durationMs);
    return /* @__PURE__ */ jsxs(
      "li",
      {
        className: cn("ia-tool-trace-step", `ia-tool-trace-step--${step.status}`),
        "data-status": step.status,
        children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "ia-tool-trace-row",
              onClick: expandable ? () => toggle(step.id) : void 0,
              disabled: !expandable,
              "aria-expanded": expandable ? expanded : void 0,
              children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: cn("ia-tool-trace-dot", `ia-tool-trace-dot--${step.status}`),
                    "aria-hidden": true
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "ia-tool-trace-label", children: step.label }),
                /* @__PURE__ */ jsxs("span", { className: "ia-tool-trace-meta", children: [
                  duration ? /* @__PURE__ */ jsx("span", { className: "ia-tool-trace-time", children: duration }) : null,
                  expandable ? /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: cn(
                        "ia-tool-trace-chevron",
                        expanded && "ia-tool-trace-chevron--open"
                      ),
                      "aria-hidden": true
                    }
                  ) : null
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsx(AnimatePresence, { initial: false, children: expandable && expanded ? /* @__PURE__ */ jsx(
            motion.div,
            {
              className: "ia-tool-trace-body",
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: 0.16, ease: [0.2, 0, 0, 1] },
              children: /* @__PURE__ */ jsxs("div", { className: "ia-tool-trace-body-inner", children: [
                step.detail ? /* @__PURE__ */ jsx("p", { className: "ia-tool-trace-detail", children: step.detail }) : null,
                step.args !== void 0 ? /* @__PURE__ */ jsxs("div", { className: "ia-tool-trace-block", children: [
                  /* @__PURE__ */ jsx("span", { className: "ia-tool-trace-block-label", children: "args" }),
                  /* @__PURE__ */ jsx("pre", { className: "ia-tool-trace-json", children: formatJson(step.args) })
                ] }) : null,
                step.result !== void 0 ? /* @__PURE__ */ jsxs("div", { className: "ia-tool-trace-block", children: [
                  /* @__PURE__ */ jsx("span", { className: "ia-tool-trace-block-label", children: "result" }),
                  /* @__PURE__ */ jsx("pre", { className: "ia-tool-trace-json", children: formatJson(step.result) })
                ] }) : null
              ] })
            },
            "body"
          ) : null })
        ]
      },
      step.id
    );
  }) });
}
function AgentDock({
  open = true,
  onOpenChange,
  title = "Agent",
  messages = [],
  reasoningSummary,
  steps,
  progress,
  children,
  className,
  footer
}) {
  const scrollerRef = React19.useRef(null);
  React19.useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !open) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (distanceFromBottom < 96) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, reasoningSummary, open]);
  return /* @__PURE__ */ jsx(AnimatePresence, { initial: false, children: open ? /* @__PURE__ */ jsxs(
    motion.aside,
    {
      className: cn("ia-agent-dock", className),
      initial: { x: 24, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: 24, opacity: 0 },
      transition: { duration: 0.16, ease: [0.2, 0, 0, 1] },
      "aria-label": title,
      children: [
        /* @__PURE__ */ jsxs("header", { className: "ia-agent-dock-header", children: [
          /* @__PURE__ */ jsxs("div", { className: "ia-agent-dock-identity", children: [
            /* @__PURE__ */ jsx("div", { className: "ia-agent-dock-avatar", "aria-hidden": true, children: /* @__PURE__ */ jsx(
              LiveShell,
              {
                size: 28,
                progress: progress ?? 0.55,
                state: progress != null && progress >= 1 ? "success" : reasoningSummary ? "thinking" : "idle"
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "ia-agent-dock-titles", children: [
              /* @__PURE__ */ jsx("span", { className: "ia-agent-dock-title", children: title }),
              progress != null ? /* @__PURE__ */ jsxs("span", { className: "ia-agent-dock-progress-label", children: [
                Math.round(Math.max(0, Math.min(1, progress)) * 100),
                "%"
              ] }) : null
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "ia-agent-dock-header-actions", children: [
            progress != null ? /* @__PURE__ */ jsx(
              ChamberMeter,
              {
                value: progress,
                size: 28,
                chambers: 8,
                label: "Agent progress",
                className: "ia-agent-dock-meter"
              }
            ) : null,
            onOpenChange ? /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                className: "ia-agent-dock-close",
                "aria-label": "Close agent dock",
                onClick: () => onOpenChange(false),
                children: "Close"
              }
            ) : null
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { ref: scrollerRef, className: "ia-agent-dock-scroll", children: [
          reasoningSummary ? /* @__PURE__ */ jsxs("div", { className: "ia-agent-dock-reasoning", "aria-live": "polite", children: [
            /* @__PURE__ */ jsx("span", { className: "ia-agent-dock-reasoning-label", children: "Reasoning" }),
            /* @__PURE__ */ jsx("p", { className: "ia-agent-dock-reasoning-text", children: reasoningSummary })
          ] }) : null,
          messages.length > 0 ? /* @__PURE__ */ jsx("ul", { className: "ia-agent-dock-messages", "aria-label": "Messages", children: messages.map((msg) => /* @__PURE__ */ jsxs(
            "li",
            {
              className: cn(
                "ia-agent-dock-message",
                `ia-agent-dock-message--${msg.role}`,
                msg.streaming && "ia-agent-dock-message--streaming"
              ),
              children: [
                /* @__PURE__ */ jsx("span", { className: "ia-agent-dock-message-role", children: msg.role }),
                /* @__PURE__ */ jsxs("p", { className: "ia-agent-dock-message-content", children: [
                  msg.content,
                  msg.streaming ? /* @__PURE__ */ jsx("span", { className: "ia-agent-dock-cursor", "aria-hidden": true }) : null
                ] })
              ]
            },
            msg.id
          )) }) : null,
          steps && steps.length > 0 ? /* @__PURE__ */ jsx("div", { className: "ia-agent-dock-trace", children: /* @__PURE__ */ jsx(ToolTrace, { steps }) }) : null,
          children ? /* @__PURE__ */ jsx("div", { className: "ia-agent-dock-children", children }) : null
        ] }),
        footer ? /* @__PURE__ */ jsx("footer", { className: "ia-agent-dock-footer", children: footer }) : null
      ]
    },
    "dock"
  ) : null });
}
function LiveFeed({ items, className, maxItems = 24 }) {
  const visible = React19.useMemo(
    () => items.slice(0, Math.max(1, maxItems)),
    [items, maxItems]
  );
  return /* @__PURE__ */ jsx("ul", { className: cn("ia-live-feed", className), "aria-label": "Live activity", children: visible.map((item) => /* @__PURE__ */ jsxs(
    "li",
    {
      className: cn("ia-live-feed-item", `ia-live-feed-item--${item.kind}`),
      "data-kind": item.kind,
      children: [
        /* @__PURE__ */ jsx(
          "span",
          {
            className: cn("ia-live-feed-mark", `ia-live-feed-mark--${item.kind}`),
            "aria-hidden": true
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "ia-live-feed-body", children: [
          /* @__PURE__ */ jsx("span", { className: "ia-live-feed-text", children: item.text }),
          /* @__PURE__ */ jsxs("span", { className: "ia-live-feed-aside", children: [
            item.meta ? /* @__PURE__ */ jsx("span", { className: "ia-live-feed-meta", children: item.meta }) : null,
            item.timestamp ? /* @__PURE__ */ jsx("time", { className: "ia-live-feed-time", dateTime: item.timestamp, children: item.timestamp }) : null
          ] })
        ] })
      ]
    },
    item.id
  )) });
}
function TickerItems({ items, prefix }) {
  return /* @__PURE__ */ jsx(Fragment, { children: items.map((item) => /* @__PURE__ */ jsxs("span", { className: "ia-ticker-item", children: [
    /* @__PURE__ */ jsx("span", { className: "ia-ticker-label", children: item.label }),
    /* @__PURE__ */ jsx("span", { className: "ia-ticker-value", children: item.value })
  ] }, `${prefix}-${item.id}`)) });
}
function Ticker({ items, className, speed = "normal" }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cn("ia-ticker", `ia-ticker--${speed}`, className),
      role: "marquee",
      "aria-label": "Market ticker",
      children: /* @__PURE__ */ jsx("div", { className: "ia-ticker-viewport", children: /* @__PURE__ */ jsxs("div", { className: "ia-ticker-track", children: [
        /* @__PURE__ */ jsx(TickerItems, { items, prefix: "a" }),
        /* @__PURE__ */ jsx("span", { className: "ia-ticker-dup", "aria-hidden": true, children: /* @__PURE__ */ jsx(TickerItems, { items, prefix: "b" }) })
      ] }) })
    }
  );
}
var PALETTE = [
  "#7B4EFF",
  "#6C4CF1",
  "#5B3CE2",
  "#8B6FFF",
  "#A892FF",
  "#3A27A8",
  "#2a2a32",
  "#4a4a55",
  "#6e6e78",
  "#16122A",
  "#C9B8FF",
  "#110E1C"
];
function hashAddress(address) {
  const normalized = address.trim().toLowerCase();
  let h = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function pick(n, salt) {
  return (Math.imul(n ^ salt, 2654435761) >>> 0) % PALETTE.length;
}
function FacetIdenticon({
  address,
  size = 28,
  title,
  className,
  ...props
}) {
  const seed = React19.useMemo(() => hashAddress(address || "0x0"), [address]);
  const facets = React19.useMemo(() => {
    const cx = 16;
    const cy = 16;
    const count = 5 + seed % 3;
    const polys = [];
    for (let i = 0; i < count; i++) {
      const a0 = (seed >> i * 3) % 360 * (Math.PI / 180);
      const a1 = a0 + (0.55 + (seed >> i + 2) % 40 / 100) * Math.PI;
      const rOuter = 13 - i % 3 * 1.5;
      const rInner = rOuter * (0.35 + (seed >> i + 5) % 25 / 100);
      const x1 = cx + Math.cos(a0) * rOuter;
      const y1 = cy + Math.sin(a0) * rOuter;
      const x2 = cx + Math.cos(a1) * rOuter;
      const y2 = cy + Math.sin(a1) * rOuter;
      const x3 = cx + Math.cos((a0 + a1) / 2) * rInner;
      const y3 = cy + Math.sin((a0 + a1) / 2) * rInner;
      const x4 = cx + Math.cos(a0 + 0.12) * (rOuter * 0.72);
      const y4 = cy + Math.sin(a0 + 0.12) * (rOuter * 0.72);
      polys.push({
        points: [
          `${x1.toFixed(2)},${y1.toFixed(2)}`,
          `${x2.toFixed(2)},${y2.toFixed(2)}`,
          `${x3.toFixed(2)},${y3.toFixed(2)}`,
          `${x4.toFixed(2)},${y4.toFixed(2)}`
        ].join(" "),
        fill: PALETTE[pick(seed, i * 17 + 3)]
      });
    }
    polys.push({
      points: "16,11 20,14 18,20 14,20 12,14",
      fill: PALETTE[pick(seed, 99)]
    });
    return polys;
  }, [seed]);
  const label = title ?? `Agent ${address.slice(0, 6)}`;
  return /* @__PURE__ */ jsxs(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32",
      width: size,
      height: size,
      role: "img",
      "aria-label": label,
      className: cn("ia-facet-identicon", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("title", { children: label }),
        /* @__PURE__ */ jsx("rect", { width: "32", height: "32", fill: "var(--ia-bg-sunken, #110E1C)" }),
        facets.map((f, i) => /* @__PURE__ */ jsx(
          "polygon",
          {
            points: f.points,
            fill: f.fill,
            stroke: "var(--ia-bg, #16122A)",
            strokeWidth: 0.6,
            strokeLinejoin: "miter"
          },
          i
        ))
      ]
    }
  );
}
function shorten(address) {
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}\u2026${address.slice(-4)}`;
}
function policyRatio(spent, limit) {
  if (!limit || limit <= 0) return 0;
  return Math.max(0, Math.min(1, spent / limit));
}
function AgentIdentity({ agent }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(FacetIdenticon, { address: agent.address, size: 28 }),
    /* @__PURE__ */ jsxs("span", { className: "ia-agent-registry-identity", children: [
      /* @__PURE__ */ jsx("span", { className: "ia-agent-registry-name", children: agent.name }),
      /* @__PURE__ */ jsx("span", { className: "ia-agent-registry-address", children: shorten(agent.address) }),
      agent.lastAction ? /* @__PURE__ */ jsx("span", { className: "ia-agent-registry-action", children: agent.lastAction }) : null
    ] })
  ] });
}
function AgentRegistry({
  agents,
  onKill,
  onSelect,
  className
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-agent-registry", className), role: "table", "aria-label": "Agent registry", children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-agent-registry-head", role: "row", children: [
      /* @__PURE__ */ jsx("span", { role: "columnheader", children: "Agent" }),
      /* @__PURE__ */ jsx("span", { role: "columnheader", children: "Policy" }),
      /* @__PURE__ */ jsx("span", { role: "columnheader", children: "Status" }),
      /* @__PURE__ */ jsx("span", { role: "columnheader", className: "ia-agent-registry-actions-head", children: "Actions" })
    ] }),
    /* @__PURE__ */ jsx("ul", { className: "ia-agent-registry-list", children: agents.map((agent) => {
      const status = agent.status ?? "active";
      const ratio = policyRatio(agent.policySpent, agent.policyLimit);
      const killed = status === "killed";
      return /* @__PURE__ */ jsxs(
        "li",
        {
          className: cn("ia-agent-registry-row", `ia-agent-registry-row--${status}`),
          children: [
            onSelect ? /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "ia-agent-registry-select",
                onClick: () => onSelect(agent.id),
                children: /* @__PURE__ */ jsx(AgentIdentity, { agent })
              }
            ) : /* @__PURE__ */ jsx("div", { className: "ia-agent-registry-select", children: /* @__PURE__ */ jsx(AgentIdentity, { agent }) }),
            /* @__PURE__ */ jsxs(
              "div",
              {
                className: "ia-agent-registry-policy",
                title: `${agent.policySpent} / ${agent.policyLimit}`,
                children: [
                  /* @__PURE__ */ jsx(
                    ChamberMeter,
                    {
                      value: ratio,
                      variant: "spiral",
                      size: 40,
                      chambers: 8,
                      label: `${agent.name} policy`
                    }
                  ),
                  /* @__PURE__ */ jsxs("span", { className: "ia-agent-registry-policy-nums", children: [
                    agent.policySpent,
                    /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: "/" }),
                    agent.policyLimit
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "span",
              {
                className: cn(
                  "ia-agent-registry-status",
                  `ia-agent-registry-status--${status}`
                ),
                children: status
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "ia-agent-registry-actions", children: /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                className: "ia-agent-registry-kill",
                disabled: killed || !onKill,
                onClick: () => onKill?.(agent.id),
                "aria-label": `Kill ${agent.name}`,
                children: "Kill"
              }
            ) })
          ]
        },
        agent.id
      );
    }) })
  ] });
}
function StreamingText({
  text,
  cps = 48,
  streaming = true,
  cursor = true,
  className,
  ...props
}) {
  const reduced = usePrefersReducedMotion2();
  const [n, setN] = React19.useState(streaming && !reduced ? 0 : text.length);
  React19.useEffect(() => {
    if (!streaming || reduced) {
      setN(text.length);
      return;
    }
    setN(0);
    const step = Math.max(1, Math.round(cps / 20));
    const id = window.setInterval(() => {
      setN((prev) => {
        if (prev >= text.length) {
          window.clearInterval(id);
          return text.length;
        }
        return Math.min(text.length, prev + step);
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [text, streaming, reduced, cps]);
  const shown = text.slice(0, n);
  const done = n >= text.length;
  return /* @__PURE__ */ jsxs("span", { className: cn("ia-streaming-text", className), ...props, children: [
    shown,
    cursor && streaming && !done ? /* @__PURE__ */ jsx("span", { className: "ia-streaming-cursor", "aria-hidden": true }) : null
  ] });
}
function TickNumber({
  value,
  durationMs = 420,
  decimals = 0,
  prefix = "",
  suffix = "",
  format,
  className,
  ...props
}) {
  const reduced = usePrefersReducedMotion2();
  const [display, setDisplay] = React19.useState(value);
  const fromRef = React19.useRef(value);
  React19.useEffect(() => {
    if (reduced) {
      setDisplay(value);
      fromRef.current = value;
      return;
    }
    const from = fromRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (value - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, durationMs, reduced]);
  const label = format ? format(display) : `${prefix}${display.toFixed(decimals)}${suffix}`;
  return /* @__PURE__ */ jsx("span", { className: cn("ia-tick-number ia-mono", className), ...props, children: label });
}
function Magnetic({ strength = 0.28, children, className }) {
  const reduced = usePrefersReducedMotion2();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, motionTokens.spring);
  const sy = useSpring(y, motionTokens.spring);
  const ref = React19.useRef(null);
  const onMove = (e) => {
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
    return /* @__PURE__ */ jsx("div", { className: cn("ia-magnetic", className), children });
  }
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      ref,
      className: cn("ia-magnetic", className),
      style: { x: sx, y: sy },
      onMouseMove: onMove,
      onMouseLeave: onLeave,
      children
    }
  );
}
function Stagger({
  children,
  delay = motionTokens.stagger,
  animate = true,
  className,
  ...props
}) {
  const reduced = usePrefersReducedMotion2();
  const items = React19.Children.toArray(children);
  if (!animate || reduced) {
    return /* @__PURE__ */ jsx("div", { className: cn("ia-stagger", className), ...props, children });
  }
  return /* @__PURE__ */ jsx("div", { className: cn("ia-stagger", className), ...props, children: items.map((child, i) => /* @__PURE__ */ jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { ...motionTokens.spring, delay: i * delay },
      children: child
    },
    i
  )) });
}
function FacetWipe({ viewKey, children, className }) {
  const reduced = usePrefersReducedMotion2();
  if (reduced) {
    return /* @__PURE__ */ jsx("div", { className: cn("ia-facet-wipe", className), children });
  }
  return /* @__PURE__ */ jsx("div", { className: cn("ia-facet-wipe", className), children: /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsx(
    motion.div,
    {
      initial: { opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
      animate: {
        opacity: 1,
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        transition: { duration: motionTokens.duration.emphatic, ease: motionTokens.ease }
      },
      exit: {
        opacity: 0,
        clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
        transition: { duration: motionTokens.duration.fast, ease: motionTokens.ease }
      },
      children
    },
    viewKey
  ) }) });
}
function MarketingSection({
  title,
  children,
  meta,
  className
}) {
  return /* @__PURE__ */ jsxs("section", { className: cn("ia-marketing-section", className), children: [
    meta ? /* @__PURE__ */ jsx("div", { className: "ia-meta", children: meta }) : null,
    /* @__PURE__ */ jsx("h2", { className: "ia-marketing-section-title", children: title }),
    /* @__PURE__ */ jsx("div", { className: "ia-marketing-section-body", children })
  ] });
}
function ConstructionSpiral({ className }) {
  const W = 480, H = 300;
  const geo = shellGeometry40();
  const all = [...geo.points, [0, 0]];
  const m = fitPoints(all, W - 160, H, 24);
  const o = m.map([0, 0]);
  const spiral = [];
  for (let i = 0; i <= 200; i++) {
    const th = i / 200 * (520 * Math.PI) / 180;
    const r = Math.exp(SPIRAL_B * th);
    const p = m.map([r * Math.cos(th), -r * Math.sin(th)]);
    spiral.push(`${p[0].toFixed(1)},${p[1].toFixed(1)}`);
  }
  return /* @__PURE__ */ jsxs("svg", { className: cn("ia-construction", className), viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Faceted shell construction from golden logarithmic spiral", children: [
    /* @__PURE__ */ jsx("title", { children: "Shell construction" }),
    /* @__PURE__ */ jsxs("g", { stroke: "currentColor", strokeOpacity: "0.1", strokeWidth: "0.5", children: [
      Array.from({ length: 12 }, (_, i) => /* @__PURE__ */ jsx("line", { x1: 16 + i * 24, y1: 12, x2: 16 + i * 24, y2: H - 12 }, `v${i}`)),
      Array.from({ length: 10 }, (_, i) => /* @__PURE__ */ jsx("line", { x1: 16, y1: 12 + i * 28, x2: W - 150, y2: 12 + i * 28 }, `h${i}`))
    ] }),
    geo.points.map((p, i) => {
      const q = m.map(p);
      return /* @__PURE__ */ jsx("line", { x1: o[0], y1: o[1], x2: q[0], y2: q[1], stroke: "currentColor", strokeOpacity: "0.25", strokeWidth: "0.6", strokeDasharray: "3 3" }, i);
    }),
    /* @__PURE__ */ jsx("polyline", { points: spiral.join(" "), fill: "none", stroke: "currentColor", strokeOpacity: "0.35", strokeWidth: "0.8", strokeDasharray: "1 3" }),
    geo.chambers.map((c, i) => /* @__PURE__ */ jsx("polygon", { points: pointsToPolygon(c.map(m.map)), fill: "none", stroke: "#7B4EFF", strokeWidth: "1.3", strokeLinejoin: "miter" }, i)),
    /* @__PURE__ */ jsx("circle", { cx: o[0], cy: o[1], r: 3, fill: "#7B4EFF" }),
    /* @__PURE__ */ jsxs("g", { fontFamily: "var(--ia-font-schematic-mono)", fontSize: "10", fill: "currentColor", opacity: "0.65", children: [
      /* @__PURE__ */ jsx("text", { x: W - 148, y: 36, children: "CONSTRUCTION" }),
      /* @__PURE__ */ jsx("text", { x: W - 148, y: 54, children: "r(\u03B8)=e^(b\u03B8)" }),
      /* @__PURE__ */ jsx("text", { x: W - 148, y: 72, children: "b=ln\u03C6/(\u03C0/2)" }),
      /* @__PURE__ */ jsxs("text", { x: W - 148, y: 90, children: [
        "\u2248",
        SPIRAL_B.toFixed(4)
      ] }),
      /* @__PURE__ */ jsx("text", { x: W - 148, y: 114, children: "step \u03B8=40\xB0" }),
      /* @__PURE__ */ jsxs("text", { x: W - 148, y: 132, children: [
        "\u03C6\u2248",
        PHI.toFixed(4)
      ] }),
      /* @__PURE__ */ jsxs("text", { x: W - 148, y: 156, children: [
        "chambers ",
        geo.chambers.length
      ] }),
      /* @__PURE__ */ jsx("text", { x: W - 148, y: 174, children: "septa k\u2192k\u22129" })
    ] })
  ] });
}
function ReadoutStrip({ className }) {
  const cells = [
    { k: "chain", v: String(hubFacts.chainId) },
    { k: "network", v: hubFacts.chainName },
    { k: "scheme", v: hubFacts.mldsa },
    { k: "standard", v: hubFacts.fips },
    { k: "pk", v: `${hubFacts.mldsaPkBytes} B` },
    { k: "sig", v: `${hubFacts.mldsaSigBytes} B` },
    { k: "hybrid", v: hubFacts.hybrid },
    { k: "products", v: String(products.length) }
  ];
  return /* @__PURE__ */ jsx("div", { className: cn("ia-readout", className), role: "group", "aria-label": "Protocol readout", children: cells.map((c) => /* @__PURE__ */ jsxs("div", { className: "ia-readout-cell", children: [
    /* @__PURE__ */ jsx("div", { className: "ia-meta", children: c.k }),
    /* @__PURE__ */ jsx("div", { className: "ia-readout-value ia-mono", children: c.v })
  ] }, c.k)) });
}
function ProductCard({ product, onNavigate, className }) {
  return /* @__PURE__ */ jsxs("button", { type: "button", className: cn("ia-product-card", className), onClick: () => onNavigate?.(product.path), children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-product-card-top", children: [
      /* @__PURE__ */ jsx("span", { className: "ia-product-card-name", children: product.name }),
      /* @__PURE__ */ jsx("span", { className: "ia-mono", style: { fontSize: 11 }, children: product.status })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "ia-product-card-desc", children: product.description }),
    /* @__PURE__ */ jsx("span", { className: "ia-mono ia-product-card-path", children: product.path })
  ] });
}
function ProductGrid({ onNavigate, items = products }) {
  return /* @__PURE__ */ jsx("div", { className: "ia-product-grid", children: items.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p, onNavigate }, p.id)) });
}
function ProductsTable({ onNavigate, items = products }) {
  return /* @__PURE__ */ jsx("div", { className: "ia-table-wrap ia-products-table", children: /* @__PURE__ */ jsxs("table", { className: "ia-table", children: [
    /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
      /* @__PURE__ */ jsx("th", { children: "Product" }),
      /* @__PURE__ */ jsx("th", { children: "What it does" }),
      /* @__PURE__ */ jsx("th", { children: "Path" }),
      /* @__PURE__ */ jsx("th", { children: "Status" }),
      /* @__PURE__ */ jsx("th", { children: "Key primitive" })
    ] }) }),
    /* @__PURE__ */ jsx("tbody", { children: items.map((p) => /* @__PURE__ */ jsxs(
      "tr",
      {
        className: "ia-table-row--clickable",
        onClick: () => onNavigate?.(p.path),
        tabIndex: 0,
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onNavigate?.(p.path);
          }
        },
        children: [
          /* @__PURE__ */ jsx("td", { className: "ia-products-table-name", children: p.name }),
          /* @__PURE__ */ jsx("td", { children: p.description }),
          /* @__PURE__ */ jsx("td", { className: "ia-mono", children: p.path }),
          /* @__PURE__ */ jsxs("td", { children: [
            /* @__PURE__ */ jsx("span", { className: p.status === "live" ? "ia-status-dot ia-status-dot--live" : p.status === "soon" ? "ia-status-dot ia-status-dot--soon" : "ia-status-dot ia-status-dot--testnet", "aria-hidden": true }),
            " ",
            /* @__PURE__ */ jsx("span", { className: "ia-mono", children: p.status })
          ] }),
          /* @__PURE__ */ jsx("td", { className: "ia-mono", children: p.primitive })
        ]
      },
      p.id
    )) })
  ] }) });
}
var HOW = [
  { n: "01", title: "Inventory", body: "Scan maps accounts by signature scheme (ECDSA, hybrid, ML-DSA)." },
  { n: "02", title: "Migrate", body: "Migrate wraps secp256k1 with ML-DSA-44 (FIPS 204) into a hybrid account." },
  { n: "03", title: "Operate", body: "Vault and Guard sign under hybrid attestation on Monad." },
  { n: "04", title: "Recover", body: "Sunset opens a timed recovery window if primary keys are lost." }
];
function HowItWorks({ className }) {
  return /* @__PURE__ */ jsx("ol", { className: cn("ia-how", className), children: HOW.map((step) => /* @__PURE__ */ jsxs("li", { className: "ia-how-step", children: [
    /* @__PURE__ */ jsx("span", { className: "ia-how-n ia-mono", children: step.n }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { className: "ia-how-title", children: step.title }),
      /* @__PURE__ */ jsx("p", { className: "ia-how-text", children: step.body })
    ] })
  ] }, step.n)) });
}
function Footer({ className }) {
  return /* @__PURE__ */ jsxs("footer", { className: cn("ia-footer", className), children: [
    /* @__PURE__ */ jsxs("span", { className: "ia-mono", children: [
      "\xA9 ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Ianthina Labs"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ia-footer-links", children: [
      /* @__PURE__ */ jsx("a", { href: "https://docs.ianthina.xyz", children: "Docs" }),
      /* @__PURE__ */ jsx("a", { href: "https://github.com/ianthina-labs", children: "GitHub" }),
      /* @__PURE__ */ jsx("span", { className: "ia-meta", children: "Apache-2.0" })
    ] })
  ] });
}
var DEFAULT_LINKS = [
  { label: "Account", href: "/app" },
  { label: "Scan", href: "/scan" },
  { label: "Migrate", href: "/migrate" },
  { label: "Guard", href: "/guard" }
];
function LandingNav({
  onNavigate,
  onLaunch,
  links = DEFAULT_LINKS.map((l) => ({ ...l })),
  className,
  ...props
}) {
  const [menuOpen, setMenuOpen] = React19.useState(false);
  React19.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);
  const go = (href) => {
    setMenuOpen(false);
    onNavigate?.(href);
  };
  const launch = () => {
    setMenuOpen(false);
    onLaunch?.();
    onNavigate?.(products[0]?.path ?? "/app");
  };
  return /* @__PURE__ */ jsxs("header", { className: cn("ia-landing-nav", className), ...props, children: [
    /* @__PURE__ */ jsx(
      "a",
      {
        href: "/",
        className: "ia-landing-nav-brand",
        "aria-label": "Ianthina Labs home",
        onClick: (e) => {
          if (onNavigate) {
            e.preventDefault();
            go("/");
          }
        },
        children: /* @__PURE__ */ jsx(Logo, { variant: "lockup", tone: "light", size: 72 })
      }
    ),
    /* @__PURE__ */ jsx("nav", { className: "ia-landing-nav-links", "aria-label": "Products", children: links.map((l) => /* @__PURE__ */ jsx(
      "a",
      {
        href: l.href,
        onClick: (e) => {
          if (onNavigate) {
            e.preventDefault();
            go(l.href);
          }
        },
        children: l.label
      },
      l.href
    )) }),
    /* @__PURE__ */ jsxs("div", { className: "ia-landing-nav-actions", children: [
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "primary",
          size: "sm",
          className: "ia-landing-nav-launch",
          onClick: launch,
          children: "Launch app"
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "ia-landing-nav-menu-btn",
          "aria-label": menuOpen ? "Close menu" : "Open menu",
          "aria-expanded": menuOpen,
          "aria-controls": "ia-landing-nav-sheet",
          onClick: () => setMenuOpen((v) => !v),
          children: /* @__PURE__ */ jsx(FacetIcon, { name: "menu", size: 20 })
        }
      )
    ] }),
    menuOpen ? /* @__PURE__ */ jsxs(
      "div",
      {
        id: "ia-landing-nav-sheet",
        className: "ia-landing-nav-sheet",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Navigation",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "ia-landing-nav-sheet-head", children: [
            /* @__PURE__ */ jsx(Logo, { variant: "lockup", tone: "light", size: 48 }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "ia-landing-nav-menu-btn",
                "aria-label": "Close menu",
                onClick: () => setMenuOpen(false),
                children: /* @__PURE__ */ jsx("span", { className: "ia-landing-nav-close-glyph", "aria-hidden": true, children: "\xD7" })
              }
            )
          ] }),
          /* @__PURE__ */ jsx("nav", { className: "ia-landing-nav-sheet-links", "aria-label": "Products", children: links.map((l) => /* @__PURE__ */ jsxs(
            "a",
            {
              href: l.href,
              className: "ia-landing-nav-sheet-link",
              onClick: (e) => {
                e.preventDefault();
                go(l.href);
              },
              children: [
                /* @__PURE__ */ jsx("span", { children: l.label }),
                /* @__PURE__ */ jsx(FacetIcon, { name: "chevron", size: 16 })
              ]
            },
            l.href
          )) }),
          /* @__PURE__ */ jsx("div", { className: "ia-landing-nav-sheet-foot", children: /* @__PURE__ */ jsx(Button, { variant: "primary", onClick: launch, className: "ia-landing-nav-sheet-launch", children: "Launch app" }) })
        ]
      }
    ) : null
  ] });
}
function MetricColumn({
  metrics,
  animate = true,
  className,
  ...props
}) {
  const reduced = usePrefersReducedMotion2();
  const [ready, setReady] = React19.useState(!animate || reduced);
  React19.useEffect(() => {
    if (!animate || reduced) {
      setReady(true);
      return;
    }
    const t = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(t);
  }, [animate, reduced]);
  return /* @__PURE__ */ jsx("section", { className: cn("ia-metric-column", className), "aria-label": "Key metrics", ...props, children: metrics.map((m) => /* @__PURE__ */ jsxs("div", { className: "ia-metric-column-item", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: cn(
          "ia-metric-column-value",
          m.signal && "ia-metric-column-value--signal"
        ),
        children: m.numeric != null ? /* @__PURE__ */ jsx(
          TickNumber,
          {
            value: ready ? m.numeric : 0,
            decimals: m.decimals ?? 0,
            prefix: m.prefix,
            suffix: m.suffix,
            durationMs: 900,
            className: "ia-metric-column-tick"
          }
        ) : m.value
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "ia-metric-column-label", children: m.label }),
    m.note ? /* @__PURE__ */ jsx("div", { className: "ia-metric-column-note", children: m.note }) : null
  ] }, m.id)) });
}
function ShellConstructionFigure({
  size = 360,
  animate = true,
  caption = "Outer wall = golden spiral chords \xB7 septa join one turn inward",
  className,
  ...props
}) {
  const reduced = usePrefersReducedMotion2();
  const draw = animate && !reduced;
  const geo = React19.useMemo(() => shellGeometry40(), []);
  const { polygons, transform } = React19.useMemo(
    () => fittedChambers(geo, size, 28),
    [geo, size]
  );
  const wallPath = React19.useMemo(
    () => pointsToPath(geo.points.map(transform.map), false),
    [geo, transform]
  );
  const spiralSamples = React19.useMemo(() => {
    const all = [...geo.samples, [0, 0]];
    const fit = fitPoints(all, size, size, 28);
    return geo.samples.map(fit.map);
  }, [geo, size]);
  return /* @__PURE__ */ jsxs("figure", { className: cn("ia-shell-figure", className), ...props, children: [
    /* @__PURE__ */ jsx("div", { className: "ia-shell-figure-meta ia-mono", children: "Fig. 01 \xB7 shell construction" }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        viewBox: `0 0 ${size} ${size}`,
        role: "img",
        "aria-label": "Faceted shell construction from a golden spiral sampled every 40 degrees",
        className: "ia-shell-figure-svg",
        children: [
          /* @__PURE__ */ jsx("title", { children: "Shell construction \xB7 40\xB0 samples" }),
          polygons.map((pts, i) => /* @__PURE__ */ jsx(
            "polygon",
            {
              points: pts,
              fill: i < 6 ? "rgba(123,78,255,0.12)" : "transparent",
              stroke: "transparent"
            },
            `fill-${i}`
          )),
          /* @__PURE__ */ jsx(
            "path",
            {
              d: wallPath,
              fill: "none",
              stroke: "#7B4EFF",
              strokeWidth: 1.5,
              pathLength: 1,
              className: cn("ia-shell-figure-stroke", draw && "ia-shell-figure-stroke--draw"),
              style: draw ? { animationDelay: "0.05s" } : void 0
            }
          ),
          geo.chambers.map((c, i) => {
            const mapped = c.map(transform.map);
            const d = pointsToPath([mapped[0], mapped[3]], false);
            return /* @__PURE__ */ jsx(
              "path",
              {
                d,
                fill: "none",
                stroke: "#16122A",
                strokeWidth: 1,
                pathLength: 1,
                className: cn("ia-shell-figure-stroke", draw && "ia-shell-figure-stroke--draw"),
                style: draw ? { animationDelay: `${0.2 + i * 0.07}s` } : void 0
              },
              `sep-${i}`
            );
          }),
          polygons.map((pts, i) => /* @__PURE__ */ jsx(
            "polygon",
            {
              points: pts,
              fill: "none",
              stroke: "#16122A",
              strokeWidth: 1,
              pathLength: 1,
              className: cn("ia-shell-figure-stroke", draw && "ia-shell-figure-stroke--draw"),
              style: draw ? { animationDelay: `${0.9 + i * 0.04}s` } : void 0
            },
            `edge-${i}`
          )),
          spiralSamples.slice(2).map((p, i) => {
            const prev = spiralSamples[i + 1];
            if (!prev) return null;
            const mid = [(p[0] + prev[0]) / 2, (p[1] + prev[1]) / 2];
            return /* @__PURE__ */ jsxs("g", { children: [
              /* @__PURE__ */ jsx("circle", { cx: p[0], cy: p[1], r: 2, fill: "#7B4EFF" }),
              i % 3 === 0 ? /* @__PURE__ */ jsx(
                "text",
                {
                  x: mid[0] + 6,
                  y: mid[1],
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 8,
                  fill: "#5C556B",
                  children: "40\xB0"
                }
              ) : null
            ] }, `ann-${i}`);
          }),
          /* @__PURE__ */ jsx(
            "text",
            {
              x: 24,
              y: size - 22,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 9,
              fill: "#5C556B",
              children: `r(theta)=e^(b*theta)  b~${SPIRAL_B.toFixed(4)}`
            }
          ),
          /* @__PURE__ */ jsx(
            "text",
            {
              x: 24,
              y: size - 10,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 9,
              fill: "#5C556B",
              children: `phi=${PHI.toFixed(5)}  step=40deg  septa k->k-9`
            }
          )
        ]
      }
    ),
    caption ? /* @__PURE__ */ jsx("figcaption", { className: "ia-shell-figure-caption ia-mono", children: caption }) : null
  ] });
}
var DEFAULT_LANDING_METRICS = [
  {
    id: "precompile",
    value: "0x12",
    label: "ML-DSA-44 precompile on Monad",
    note: "spec \xB7 fixed",
    signal: true
  },
  {
    id: "ecdsa",
    numeric: 61,
    suffix: "%",
    label: "Watched EOAs still ECDSA-only",
    note: "(sample) \xB7 illustrative, not live mainnet"
  },
  {
    id: "step",
    value: "40\xB0",
    label: "Shell construction sample step",
    note: "geometry rule"
  }
];
function LandingHeroQuant({
  headline = "Quantum-safe accounts for Monad.",
  subline = "Hybrid ECDSA + ML-DSA-44 signatures. Scan exposure, then migrate with agent-drafted plans you approve.",
  metrics = DEFAULT_LANDING_METRICS,
  onScan,
  onLaunch,
  primaryLabel = "Scan an address",
  secondaryLabel = "Launch app",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx("section", { className: cn("ia-landing-hero-quant", className), ...props, children: /* @__PURE__ */ jsxs("div", { className: "ia-landing-hero-quant-grid", children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-landing-hero-quant-copy", children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-landing-hero-quant-lead", children: [
        /* @__PURE__ */ jsx("h1", { children: headline }),
        /* @__PURE__ */ jsx("p", { children: subline })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "ia-landing-hero-quant-ctas", children: [
        /* @__PURE__ */ jsx(Button, { variant: "primary", onClick: onScan, children: primaryLabel }),
        /* @__PURE__ */ jsx(Button, { variant: "secondary", onClick: onLaunch, children: secondaryLabel })
      ] })
    ] }),
    /* @__PURE__ */ jsx(MetricColumn, { metrics }),
    /* @__PURE__ */ jsx(ShellConstructionFigure, { className: "ia-landing-hero-quant-figure" })
  ] }) });
}
var BASE_STEPS = [
  { id: "1", label: "resolve ENS", status: "pending" },
  { id: "2", label: "scan EOAs", status: "pending" },
  { id: "3", label: "score hybrid gap", status: "pending" },
  { id: "4", label: "draft migrate plan", status: "pending" }
];
function LiveRunSection({
  intent = "scan vitalik.eth",
  loop = true,
  onApprove,
  className,
  ...props
}) {
  const reduced = usePrefersReducedMotion2();
  const [steps, setSteps] = React19.useState(BASE_STEPS);
  const [progress, setProgress] = React19.useState(0.08);
  const [cycle, setCycle] = React19.useState(0);
  React19.useEffect(() => {
    if (reduced) {
      setSteps([
        { id: "1", label: "resolve ENS", status: "done", durationMs: 180 },
        {
          id: "2",
          label: "scan EOAs",
          status: "done",
          durationMs: 940,
          result: { ecdsa: 0.71, accounts: 4 }
        },
        { id: "3", label: "score hybrid gap", status: "done", durationMs: 420, result: { gap: 0.59 } },
        {
          id: "4",
          label: "draft migrate plan",
          status: "done",
          durationMs: 610,
          result: { planId: "mig-0x9f" }
        }
      ]);
      setProgress(1);
      return;
    }
    setSteps(BASE_STEPS.map((s) => ({ ...s })));
    setProgress(0.08);
    const timers = [];
    const at = (ms, fn) => {
      timers.push(window.setTimeout(fn, ms));
    };
    at(400, () => {
      setSteps(
        (s) => s.map((step) => step.id === "1" ? { ...step, status: "running" } : step)
      );
      setProgress(0.18);
    });
    at(1100, () => {
      setSteps(
        (s) => s.map(
          (step) => step.id === "1" ? { ...step, status: "done", durationMs: 180, args: { name: "vitalik.eth" } } : step.id === "2" ? { ...step, status: "running", detail: "4 accounts \xB7 ECDSA share" } : step
        )
      );
      setProgress(0.38);
    });
    at(2200, () => {
      setSteps(
        (s) => s.map(
          (step) => step.id === "2" ? {
            ...step,
            status: "done",
            durationMs: 940,
            result: { ecdsa: 0.71, accounts: 4 }
          } : step.id === "3" ? { ...step, status: "running" } : step
        )
      );
      setProgress(0.58);
    });
    at(3e3, () => {
      setSteps(
        (s) => s.map(
          (step) => step.id === "3" ? { ...step, status: "done", durationMs: 420, result: { gap: 0.59 } } : step.id === "4" ? { ...step, status: "running", detail: "3 wallets \u2192 hybrid" } : step
        )
      );
      setProgress(0.82);
    });
    at(4200, () => {
      setSteps(
        (s) => s.map(
          (step) => step.id === "4" ? {
            ...step,
            status: "done",
            durationMs: 610,
            result: { planId: "mig-0x9f" }
          } : step
        )
      );
      setProgress(1);
    });
    if (loop) {
      at(7e3, () => setCycle((c) => c + 1));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [cycle, loop, reduced]);
  const phase = progress >= 1 ? "plan ready" : progress >= 0.82 ? "drafting" : progress >= 0.58 ? "scoring" : "scanning";
  const ready = progress >= 1;
  return /* @__PURE__ */ jsx("section", { className: cn("ia-live-run", className), "aria-label": "Live agent run", ...props, children: /* @__PURE__ */ jsxs("div", { className: "ia-live-run-panel", children: [
    /* @__PURE__ */ jsxs("header", { className: "ia-live-run-head", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "ia-live-run-kicker ia-mono", children: "Active run" }),
        /* @__PURE__ */ jsx("h2", { className: "ia-live-run-title", children: intent })
      ] }),
      /* @__PURE__ */ jsx(Badge, { tone: "accent", children: phase })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ia-live-run-body", children: [
      /* @__PURE__ */ jsxs("div", { className: "ia-live-run-trace", children: [
        /* @__PURE__ */ jsx("p", { className: "ia-live-run-sub", children: "Tool steps stream as the agent works. Approve when the migrate plan seals." }),
        /* @__PURE__ */ jsx(ToolTrace, { steps }),
        /* @__PURE__ */ jsx(
          AgentSnippet,
          {
            language: "mcp",
            title: "agent twin",
            code: `tools.call("scan.ens", {
  name: "vitalik.eth",
  chain: "monad-testnet"
})`
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("aside", { className: "ia-live-run-seal", children: [
        /* @__PURE__ */ jsxs("div", { className: "ia-live-run-seal-head ia-mono", children: [
          /* @__PURE__ */ jsx("span", { children: "Seal" }),
          /* @__PURE__ */ jsxs("span", { children: [
            Math.round(progress * 100),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "ia-live-run-seal-stage", children: /* @__PURE__ */ jsx(
          LiveShell,
          {
            size: 120,
            progress,
            state: ready ? "success" : "working"
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "ia-live-run-seal-meta ia-mono", children: [
          "chambers ",
          Math.round(progress * 11),
          " / 11 \xB7 ",
          Math.round(progress * 100),
          "%",
          /* @__PURE__ */ jsx("br", {}),
          ready ? "plan ready for approve" : "filling under active tools"
        ] }),
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "primary",
            disabled: !ready,
            onClick: onApprove,
            className: "ia-live-run-approve",
            children: ready ? "Approve migrate plan" : "Waiting on tools\u2026"
          }
        )
      ] })
    ] })
  ] }) });
}
var INDEX_ORDER = ["core", "scan", "migrate", "vault", "sunset", "guard"];
function orderedProducts(items) {
  const map2 = new Map(items.map((p) => [p.id, p]));
  const out = [];
  for (const id of INDEX_ORDER) {
    const p = map2.get(id);
    if (p) out.push(p);
  }
  for (const p of items) {
    if (!INDEX_ORDER.includes(p.id)) out.push(p);
  }
  return out;
}
function ProductIndex({
  items = products,
  onNavigate,
  title = "Products",
  className,
  ...props
}) {
  const rows = orderedProducts(items);
  return /* @__PURE__ */ jsxs("section", { className: cn("ia-product-index", className), ...props, children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-product-index-head", children: [
      /* @__PURE__ */ jsx("div", { className: "ia-mono ia-product-index-kicker", children: "Directory" }),
      /* @__PURE__ */ jsx("h2", { children: title })
    ] }),
    /* @__PURE__ */ jsx("ol", { className: "ia-product-index-list", children: rows.map((p, i) => {
      const n = String(i + 1).padStart(2, "0");
      return /* @__PURE__ */ jsx("li", { className: "ia-product-index-row", children: /* @__PURE__ */ jsxs(
        "a",
        {
          href: p.path,
          className: "ia-product-index-link",
          onClick: (e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate(p.path);
            }
          },
          children: [
            /* @__PURE__ */ jsx("span", { className: "ia-product-index-n ia-mono", children: n }),
            /* @__PURE__ */ jsx("span", { className: "ia-product-index-name", children: p.name }),
            /* @__PURE__ */ jsx("span", { className: "ia-product-index-path ia-mono", children: p.path }),
            /* @__PURE__ */ jsx("span", { className: "ia-product-index-primitive ia-mono", children: p.primitive }),
            /* @__PURE__ */ jsx("span", { className: "ia-product-index-chevron", "aria-hidden": true, children: /* @__PURE__ */ jsx(FacetIcon, { name: "chevron", size: 16 }) })
          ]
        }
      ) }, p.id);
    }) })
  ] });
}
var DEFAULT_STEPS = [
  {
    n: "01",
    title: "Scan",
    body: "Inventory accounts by signature scheme \u2014 ECDSA, hybrid, or ML-DSA \u2014 and measure exposure."
  },
  {
    n: "02",
    title: "Plan",
    body: "An agent drafts a migrate plan with cost, risk, and gas. You review before anything signs."
  },
  {
    n: "03",
    title: "Approve",
    body: "Simulate freely, then Approve & sign seals the hybrid upgrade (ECDSA + ML-DSA-44)."
  },
  {
    n: "04",
    title: "Operate",
    body: "Vault, Guard, and Sunset run under hybrid attestation \u2014 agents as first-class users."
  }
];
function LandingHowItWorks({
  steps = DEFAULT_STEPS,
  title = "How it works",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("section", { className: cn("ia-landing-how", className), ...props, children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-landing-how-head", children: [
      /* @__PURE__ */ jsx("div", { className: "ia-mono ia-landing-how-kicker", children: "Schematic" }),
      /* @__PURE__ */ jsx("h2", { children: title })
    ] }),
    /* @__PURE__ */ jsx("ol", { className: "ia-landing-how-list", children: steps.map((s) => /* @__PURE__ */ jsxs("li", { className: "ia-landing-how-step", children: [
      /* @__PURE__ */ jsx("span", { className: "ia-landing-how-n ia-mono", children: s.n }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "ia-landing-how-title", children: s.title }),
        /* @__PURE__ */ jsx("p", { className: "ia-landing-how-body", children: s.body })
      ] })
    ] }, s.n)) })
  ] });
}
function ChamberLoader({
  size = 48,
  label = "Loading",
  className,
  ...props
}) {
  const [filled, setFilled] = React19.useState(0);
  const [reduced, setReduced] = React19.useState(false);
  const total = 11;
  React19.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  React19.useEffect(() => {
    if (reduced) {
      setFilled(Math.floor(total / 2));
      return;
    }
    const id = window.setInterval(() => {
      setFilled((s) => (s + 1) % (total + 1));
    }, 140);
    return () => window.clearInterval(id);
  }, [reduced, total]);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn("ia-chamber-loader", className),
      role: "status",
      "aria-live": "polite",
      "aria-label": label,
      ...props,
      children: [
        /* @__PURE__ */ jsx(ChamberMeter, { value: filled / total, size }),
        /* @__PURE__ */ jsx("span", { className: "ia-sr-only", children: label })
      ]
    }
  );
}
function StatNumeral({
  variant = "instrument",
  size = "lg",
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cn(
        "ia-stat-numeral",
        `ia-stat-numeral--${variant}`,
        `ia-stat-numeral--${size}`,
        className
      ),
      ...props,
      children
    }
  );
}
function Sparkline({ values, width = 96, height = 24, className, ...props }) {
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = i / Math.max(values.length - 1, 1) * (width - 2) + 1;
    const y = height - 2 - (v - min) / span * (height - 4);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return /* @__PURE__ */ jsx("svg", { width, height, viewBox: `0 0 ${width} ${height}`, className: cn("ia-sparkline", className), "aria-hidden": true, ...props, children: /* @__PURE__ */ jsx("polyline", { fill: "none", stroke: "var(--ia-accent)", strokeWidth: "1.25", strokeLinejoin: "miter", strokeLinecap: "square", points: pts }) });
}
function shorten2(address, chars = 4) {
  if (address.length <= chars * 2 + 2) return address;
  return `${address.slice(0, chars + 2)}\u2026${address.slice(-chars)}`;
}
function AddressPill({
  address,
  ensName,
  explorerUrl,
  showCopy = true,
  className,
  ...props
}) {
  const [copied, setCopied] = React19.useState(false);
  const label = ensName || shorten2(address);
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-address-pill", className), ...props, children: [
    /* @__PURE__ */ jsx("span", { className: "ia-address-avatar", "aria-hidden": true }),
    /* @__PURE__ */ jsx(Tooltip, { content: address, children: /* @__PURE__ */ jsx("span", { className: "ia-address-label", children: label }) }),
    showCopy ? /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "ia-address-action",
        onClick: copy,
        "aria-label": copied ? "Copied" : "Copy address",
        children: copied ? "\u2713" : "\u29C9"
      }
    ) : null,
    explorerUrl ? /* @__PURE__ */ jsx(
      "a",
      {
        className: "ia-address-action",
        href: explorerUrl,
        target: "_blank",
        rel: "noreferrer",
        "aria-label": "View on explorer",
        children: "\u2197"
      }
    ) : null
  ] });
}
function shorten3(address) {
  return `${address.slice(0, 6)}\u2026${address.slice(-4)}`;
}
function WalletButtonUI({
  connected,
  address,
  displayName,
  chainLabel = "Monad",
  balanceLabel,
  onConnect,
  onOpenAccount,
  onOpenChain,
  className,
  ...props
}) {
  if (!connected || !address) {
    return /* @__PURE__ */ jsx(Button, { className: cn("ia-wallet-button", className), onClick: onConnect, ...props, children: "Connect" });
  }
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-wallet-connected", className), children: [
    balanceLabel ? /* @__PURE__ */ jsx("span", { className: "ia-wallet-balance", children: balanceLabel }) : null,
    /* @__PURE__ */ jsx(
      Button,
      {
        variant: "secondary",
        size: "sm",
        type: "button",
        onClick: onOpenChain ?? onOpenAccount,
        children: /* @__PURE__ */ jsx("span", { className: "ia-wallet-chain", children: chainLabel })
      }
    ),
    /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onOpenAccount, ...props, children: /* @__PURE__ */ jsx("span", { className: "ia-wallet-addr", children: displayName || shorten3(address) }) })
  ] });
}
function WalletButton({
  chainLabel = "Monad",
  className,
  ...buttonProps
}) {
  const [node, setNode] = React19.useState(
    /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled: true, className, children: "\u2026" })
  );
  React19.useEffect(() => {
    let cancelled = false;
    void import('@rainbow-me/rainbowkit').then(({ ConnectButton }) => {
      if (cancelled) return;
      setNode(
        /* @__PURE__ */ jsx(ConnectButton.Custom, { children: ({
          account,
          chain,
          openAccountModal,
          openChainModal,
          openConnectModal,
          mounted
        }) => {
          if (!mounted) {
            return /* @__PURE__ */ jsx(Button, { size: "sm", variant: "secondary", disabled: true, className, children: "\u2026" });
          }
          return /* @__PURE__ */ jsx(
            WalletButtonUI,
            {
              ...buttonProps,
              className,
              connected: Boolean(account),
              address: account?.address,
              displayName: account?.displayName,
              balanceLabel: account?.displayBalance,
              chainLabel: chain?.name ?? chainLabel,
              onConnect: openConnectModal,
              onOpenAccount: openAccountModal,
              onOpenChain: openChainModal
            }
          );
        } })
      );
    }).catch(() => {
      if (cancelled) return;
      setNode(
        /* @__PURE__ */ jsx(
          WalletButtonUI,
          {
            ...buttonProps,
            className,
            chainLabel,
            onConnect: () => {
              console.warn(
                "@ianthina/ui: install @rainbow-me/rainbowkit to use <WalletButton />"
              );
            }
          }
        )
      );
    });
    return () => {
      cancelled = true;
    };
  }, [chainLabel, className]);
  return /* @__PURE__ */ jsx(Fragment, { children: node });
}
var map = {
  idle: { label: "Ready", tone: "neutral" },
  pending: { label: "Pending", tone: "info" },
  confirming: { label: "Confirming", tone: "warning" },
  success: { label: "Confirmed", tone: "success" },
  reverted: { label: "Reverted", tone: "danger" },
  failed: { label: "Failed", tone: "danger" }
};
function TxStatus({ status, hash, explorerUrl, className, ...props }) {
  const meta = map[status];
  const busy = status === "pending" || status === "confirming";
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-tx-status", className), ...props, children: [
    busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm", label: meta.label }) : null,
    /* @__PURE__ */ jsx(Badge, { tone: meta.tone, children: meta.label }),
    hash ? explorerUrl ? /* @__PURE__ */ jsxs("a", { className: "ia-tx-hash", href: explorerUrl, target: "_blank", rel: "noreferrer", children: [
      hash.slice(0, 10),
      "\u2026"
    ] }) : /* @__PURE__ */ jsxs("span", { className: "ia-tx-hash", children: [
      hash.slice(0, 10),
      "\u2026"
    ] }) : null
  ] });
}
var labels = {
  verified: "Hybrid verified",
  attested: "Attested",
  pending: "Awaiting signatures",
  invalid: "Invalid"
};
function SignatureBadge({
  state = "verified",
  ecdsa = true,
  mldsa = true,
  className,
  ...props
}) {
  const tone = state === "verified" ? "success" : state === "attested" ? "info" : state === "pending" ? "warning" : "danger";
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-sig-badge", className), ...props, children: [
    /* @__PURE__ */ jsx(Tooltip, { content: "Hybrid ECDSA + ML-DSA (Dilithium) signature scheme", children: /* @__PURE__ */ jsx(Badge, { tone, children: labels[state] }) }),
    /* @__PURE__ */ jsxs("div", { className: "ia-sig-parts", "aria-label": "Signature parts", children: [
      /* @__PURE__ */ jsx("span", { className: cn("ia-sig-chip", ecdsa && "ia-sig-chip--on"), children: "ECDSA" }),
      /* @__PURE__ */ jsx("span", { className: cn("ia-sig-chip", mldsa && "ia-sig-chip--on"), children: "ML-DSA" })
    ] })
  ] });
}
function band(score) {
  if (score < 25) return "low";
  if (score < 50) return "moderate";
  if (score < 75) return "high";
  return "critical";
}
function RiskMeter({ score, label = "Protection", showValue = true, className, ...props }) {
  const clamped = Math.max(0, Math.min(100, score));
  const level = band(clamped);
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-risk", `ia-risk--${level}`, className), ...props, children: [
    /* @__PURE__ */ jsx(ChamberMeter, { score: clamped, size: 40, label }),
    /* @__PURE__ */ jsxs("div", { className: "ia-risk-meta", children: [
      /* @__PURE__ */ jsx("span", { children: label }),
      showValue ? /* @__PURE__ */ jsxs("strong", { children: [
        Math.round(clamped),
        " \xB7 ",
        level
      ] }) : null
    ] })
  ] });
}
function AmountInput({
  tokenSymbol = "MON",
  balance,
  onMax,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("ia-amount", className), children: [
    /* @__PURE__ */ jsx(
      TextField,
      {
        inputMode: "decimal",
        placeholder: "0.0",
        endAdornment: /* @__PURE__ */ jsxs("span", { className: "ia-amount-token", children: [
          onMax ? /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: onMax, children: "Max" }) : null,
          /* @__PURE__ */ jsx("strong", { children: tokenSymbol })
        ] }),
        ...props
      }
    ),
    balance ? /* @__PURE__ */ jsxs("div", { className: "ia-amount-balance", children: [
      "Balance: ",
      balance
    ] }) : null
  ] });
}

export { ActionCard, AddressPill, AgentDock, AgentRegistry, AgentSnippet, Alert, AmountInput, AppBar, AppPanel, Badge, BottomSheet, Button, ChainBadge, ChamberLoader, ChamberMeter, Checkbox, CommandPalette, ConstructionSpiral, ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger, Countdown, DEFAULT_LANDING_METRICS, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, EmptyState, ErrorState, FacetIcon, FacetIdenticon, FacetWipe, Footer, HowItWorks, HubShell, Inspector, InspectorRow, InspectorSection, IntentBar, LandingHeroQuant, LandingHowItWorks, LandingNav, ListCard, LiveFeed, LiveRunSection, LiveShell, LiveShell3D, Logo, Magnetic, MarketingSection, Menu, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuSeparator, MenuShortcut, MenuTrigger, MetricColumn, MobileTabBar, NotificationBanner, Panel, PlanCard, Popover, PopoverAnchor, PopoverContent, PopoverTrigger, ProductCard, ProductGrid, ProductIndex, ProductsTable, Progress, ReadoutStrip, RiskMeter, SegmentedControl, Select, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Shell, ShellConstructionFigure, SideNav, Sidebar, SignatureBadge, Skeleton, SkeletonRows, Slider, SourceList, Sparkline, Spinner, Stagger, StatNumeral, Stepper, StreamingText, Table, Tabs, TabsContent, TabsList, TabsTrigger, TextField, ThemeProvider, TickNumber, Ticker, Toast, ToastProvider, ToastViewport, Toggle, ToolTrace, Toolbar, ToolbarGroup, ToolbarSpacer, Tooltip, TrafficLights, TxStatus, WalletButton, WalletButtonUI, Window, buttonVariants, cn, findNavByPath, footerNav, hubFacts, motionTokens, navigation, prefersReducedMotion, products, usePrefersReducedMotion2 as usePrefersReducedMotion };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map