export { ianthinaTailwindPreset, ianthinaTailwindTheme } from './chunk-7BFKVXEW.js';
export { ianthinaRainbowKitTheme, ianthinaRainbowKitThemeDark } from './chunk-UUSZGVFZ.js';
export { blur, colors, darkTheme, gradients, lightTheme, motion, radius, shadows, spacing, tokens, typography, zIndex } from './chunk-JVRC5FPG.js';
import { shellGeometry60, shellGeometry40, fittedChambers, CHAMBER_SHADES, fitPoints, pointsToPolygon, SPIRAL_B, PHI, fittedOuterWall } from './chunk-W2LWLFMY.js';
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
          children: columns.map((col) => /* @__PURE__ */ jsx("td", { style: { textAlign: col.align }, children: col.render ? col.render(row) : col.accessor?.(row) ?? null }, col.key))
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
function HubShell({
  current,
  theme = "dark",
  onThemeChange,
  onNavigate,
  walletSlot,
  children,
  className,
  breadcrumb,
  statusLine
}) {
  const [collapsed, setCollapsed] = React19.useState(false);
  const [mobileOpen, setMobileOpen] = React19.useState(false);
  const [cmdOpen, setCmdOpen] = React19.useState(false);
  const { group, item } = findNavByPath(current);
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
  return /* @__PURE__ */ jsxs(ThemeProvider, { theme: theme === "system" ? "system" : theme, className: cn("ia-hub", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "ia-hub-layout", children: [
      /* @__PURE__ */ jsx(
        SideNav,
        {
          current,
          collapsed,
          onCollapsedChange: setCollapsed,
          onNavigate,
          mobileOpen,
          onMobileOpenChange: setMobileOpen
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "ia-hub-main", children: [
        /* @__PURE__ */ jsxs("header", { className: "ia-topbar", children: [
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
          /* @__PURE__ */ jsxs(Button, { variant: "secondary", size: "sm", onClick: () => setCmdOpen(true), "aria-keyshortcuts": "Meta+K", children: [
            /* @__PURE__ */ jsx(FacetIcon, { name: "search", size: 14 }),
            /* @__PURE__ */ jsx("span", { className: "ia-meta", children: "search" }),
            /* @__PURE__ */ jsx("span", { className: "ia-mono", children: "\u2318K" })
          ] }),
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
      ] })
    ] }),
    /* @__PURE__ */ jsx(CommandPalette, { open: cmdOpen, onOpenChange: setCmdOpen, onNavigate })
  ] });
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
function shorten(address, chars = 4) {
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
  const label = ensName || shorten(address);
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
function shorten2(address) {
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
    /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onOpenAccount, ...props, children: /* @__PURE__ */ jsx("span", { className: "ia-wallet-addr", children: displayName || shorten2(address) }) })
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

export { AddressPill, Alert, AmountInput, AppPanel, Badge, Button, ChainBadge, ChamberLoader, ChamberMeter, Checkbox, CommandPalette, ConstructionSpiral, ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger, Countdown, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, EmptyState, ErrorState, FacetIcon, Footer, HowItWorks, HubShell, Inspector, InspectorRow, InspectorSection, Logo, MarketingSection, Menu, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuSeparator, MenuShortcut, MenuTrigger, NotificationBanner, Panel, Popover, PopoverAnchor, PopoverContent, PopoverTrigger, ProductCard, ProductGrid, ProductsTable, Progress, ReadoutStrip, RiskMeter, SegmentedControl, Select, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Shell, SideNav, Sidebar, SignatureBadge, Skeleton, SkeletonRows, Slider, SourceList, Sparkline, Spinner, StatNumeral, Stepper, Table, Tabs, TabsContent, TabsList, TabsTrigger, TextField, ThemeProvider, Toast, ToastProvider, ToastViewport, Toggle, Toolbar, ToolbarGroup, ToolbarSpacer, Tooltip, TrafficLights, TxStatus, WalletButton, WalletButtonUI, Window, buttonVariants, cn, findNavByPath, footerNav, hubFacts, navigation, products };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map