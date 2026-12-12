# @ianthina/ui

Shared design system for [Ianthina Labs](https://github.com/ianthina-labs) — quantum-safe smart accounts on Monad. macOS-inspired React components, design tokens, and a RainbowKit theme that every Ianthina app (core, Sunset, Scan, Migrate, Vault, Guard) can adopt.

**License:** Apache-2.0 · **No secrets required to install.**

## Install

From npm (when published):

```bash
pnpm add @ianthina/ui
```

Directly from GitHub (public, no auth):

```bash
pnpm add github:ianthina-labs/ui
# or a branch / commit
pnpm add github:ianthina-labs/ui#main
```

Peer deps: `react` and `react-dom` (≥18). `@rainbow-me/rainbowkit` is optional and only needed if you import the RainbowKit theme.

## Quick start

```tsx
import "@ianthina/ui/styles.css";
import {
  ThemeProvider,
  Window,
  Button,
  Logo,
  WalletButton,
} from "@ianthina/ui";
import { ianthinaRainbowKitTheme } from "@ianthina/ui/rainbowkit";

export function App() {
  return (
    <ThemeProvider theme="system">
      <Window title={<Logo variant="lockup" size={22} />}>
        <WalletButton onConnect={() => {/* open RainbowKit */}} />
        <Button>Continue</Button>
      </Window>
    </ThemeProvider>
  );
}
```

Wire RainbowKit with the matching theme:

```tsx
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { ianthinaRainbowKitTheme } from "@ianthina/ui/rainbowkit";

<RainbowKitProvider theme={ianthinaRainbowKitTheme}>{children}</RainbowKitProvider>
```

## Theming

- Import `@ianthina/ui/styles.css` once at the app root (tokens + component styles).
- Wrap with `ThemeProvider` (`theme="light" | "dark" | "system"`). System follows `prefers-color-scheme`.
- Tokens are CSS variables on `:root` / `[data-ianthina-theme]` (e.g. `--ia-primary`, `--ia-bg`, `--ia-fg`).
- TypeScript tokens: `import { tokens, colors } from "@ianthina/ui"`.
- Tailwind v4: `import { ianthinaTailwindTheme } from "@ianthina/ui/tailwind"` and map into your `@theme`, or consume the CSS variables directly.

### Palette

| Token | Hex |
| --- | --- |
| Primary | `#7B4EFF` |
| Monad ref | `#836EF9` |
| Deep / mid / lilac | `#5B3CE2` / `#6C4CF1` / `#A892FF` |
| Facet / core | `#B7A4FF` / `#3A27A8` |
| App gradient | `#9A7BFF` → `#7B4EFF` → `#4B2FC4` |
| Off-white / near-black / ink | `#F7F5FC` / `#110E1C` / `#16122A` |

Typography: **Outfit** for display/wordmark, **Inter** + system UI stack for dense controls. Brand marks come from [ianthina-labs/brand](https://github.com/ianthina-labs/brand).

## Components

**Chrome:** `Window`, `TrafficLights`, `Sidebar`, `SourceList`, `Toolbar`, `Inspector`  
**Controls:** `Button`, `TextField`, `Select`, `Toggle`, `Checkbox`, `Slider`, `SegmentedControl`, `Tabs`  
**Overlays:** `Popover`, `Menu`, `ContextMenu`, `Sheet`, `Dialog`, `Alert`, `Toast`, `NotificationBanner`, `Tooltip`  
**Data:** `Table`, `Badge`, `Progress`, `Spinner`, `EmptyState`, `Stepper`, `Countdown`  
**Web3:** `AddressPill`, `WalletButton`, `ChainBadge`, `TxStatus`, `SignatureBadge`, `RiskMeter`, `AmountInput`  
**Brand:** `Logo` (mark / wordmark / lockup)

## Storybook

```bash
pnpm install
pnpm storybook
```

Example screens under **Examples** are the UX reference for Vault, Scan, Migrate, and Guard.

## Scripts

| Script | Purpose |
| --- | --- |
| `pnpm build` | ESM + types (`tsup`) and CSS into `dist/` |
| `pnpm test` | Vitest + Testing Library (+ axe a11y) |
| `pnpm lint` / `pnpm typecheck` | ESLint / `tsc` |
| `pnpm build-storybook` | Static docs site |

## Package exports

| Export | Path |
| --- | --- |
| Components + tokens | `@ianthina/ui` |
| Full CSS | `@ianthina/ui/styles.css` |
| Tokens CSS only | `@ianthina/ui/tokens.css` |
| Tailwind theme map | `@ianthina/ui/tailwind` |
| RainbowKit theme | `@ianthina/ui/rainbowkit` |

## Local development

```bash
pnpm install
pnpm test
pnpm build
pnpm build-storybook
```

Built with Radix primitives, TypeScript, and a Sonoma/Sequoia-inspired visual language branded for Monad.
