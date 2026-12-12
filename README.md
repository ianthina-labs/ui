# @ianthina/ui

Agent-native Instrument + Schematic design system for [Ianthina Labs](https://github.com/ianthina-labs) — quantum-safe smart accounts on Monad. IntentBar, AgentDock, LiveShell, human-in-the-loop approval, and machine-readable agent snippets — plus Hub shell and RainbowKit theme.

**License:** Apache-2.0 · **No secrets required to install.** · **v0.4.6**


## Mobile (v0.4.6)

`HubShell` switches below 768px to `AppBar` + `MobileTabBar`. Use `BottomSheet` for approvals and `ListCard` for stacked table rows. Landing nav collapses to a full-height menu sheet; product index rows are full-width with chevrons.

## Install

Pin the release tag (recommended for apps):

```bash
pnpm add github:ianthina-labs/ui#v0.4.6
```

Equivalents:

```bash
npm install github:ianthina-labs/ui#v0.4.6
yarn add github:ianthina-labs/ui#v0.4.6
```

From npm (when published):

```bash
pnpm add @ianthina/ui
```

Tracking `main` (may move):

```bash
pnpm add github:ianthina-labs/ui#main
```

Release tags ship a committed `dist/`. The package `prepare` script uses that build and does **not** require optional RainbowKit types in the consumer. Peer deps: `react` and `react-dom` (≥18). `@rainbow-me/rainbowkit` is optional and only needed for `<WalletButton />` / `@ianthina/ui/rainbowkit`.

## Quick start

```tsx
import "@ianthina/ui/styles.css";
import {
  ThemeProvider,
  HubShell,
  Button,
  Logo,
  WalletButtonUI,
  Panel,
} from "@ianthina/ui";

export function App() {
  return (
    <HubShell
      current="/"
      theme="dark"
      walletSlot={<WalletButtonUI />}
    >
      <Panel title="Overview" meta="live">
        <Logo variant="lockup" size={22} />
        <Button>Continue</Button>
      </Panel>
    </HubShell>
  );
}
```

Wire RainbowKit when you need a live ConnectButton:

```tsx
import { RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WalletButton } from "@ianthina/ui";
import { ianthinaRainbowKitThemeDark } from "@ianthina/ui/rainbowkit";

<RainbowKitProvider theme={ianthinaRainbowKitThemeDark}>
  <WalletButton />
</RainbowKitProvider>
```

## Theming

- Import `@ianthina/ui/styles.css` once at the app root.
- Wrap with `ThemeProvider` or use `HubShell` (`theme="light" | "dark" | "system"`).
- Tokens are CSS variables on `:root` / `[data-ianthina-theme]` (e.g. `--ia-primary`, `--ia-bg`, `--ia-fg`).
- TypeScript: `import { tokens, colors, navigation } from "@ianthina/ui"`.
- Tailwind v4: `import { ianthinaTailwindTheme } from "@ianthina/ui/tailwind"`.

### Palette

| Token | Hex |
| --- | --- |
| Primary | `#7B4EFF` |
| Monad ref | `#836EF9` |
| Near-black (dark hero) | `#110E1C` |
| Ink / elevated dark | `#16122A` |
| Off-white (light bg) | `#F7F5FC` |

Typography: **Inter** (UI), **JetBrains Mono** (numbers / metadata), **Outfit** (wordmark only). Brand marks from [ianthina-labs/brand](https://github.com/ianthina-labs/brand). See `DESIGN.md` for the full v0.2 language.

## Components

**Hub:** `HubShell`, `SideNav`, `CommandPalette`, `Panel`, `MarketingSection`, `ProductCard`, `ProductGrid`, `Footer`  
**Chrome (legacy-compatible):** `Window` (pane wrapper), `Toolbar`, `Sidebar`, `SourceList`, `Inspector`  
**Controls:** `Button`, `TextField`, `Select`, `Toggle`, `Checkbox`, `Slider`, `SegmentedControl`, `Tabs`  
**Overlays:** `Popover`, `Menu`, `ContextMenu`, `Sheet`, `Dialog`, `Alert`, `Toast`, `NotificationBanner`, `Tooltip`  
**Data:** `Table`, `Badge`, `Progress`, `Spinner`, `EmptyState`, `Skeleton`, `ErrorState`, `Stepper`, `Countdown`  
**Web3:** `AddressPill`, `WalletButton` / `WalletButtonUI`, `ChainBadge`, `TxStatus`, `SignatureBadge`, `RiskMeter`, `AmountInput`  
**Brand:** `Logo` · **Nav data:** `navigation`, `products`, `footerNav`

## Storybook

```bash
pnpm install
pnpm storybook
```

Examples under **Examples** show HubShell for landing, Vault, Scan, Migrate, and Guard (light + dark).

## Scripts

| Script | Purpose |
| --- | --- |
| `pnpm build` | ESM + types (`tsup`) and CSS into `dist/` |
| `pnpm test` | Vitest + Testing Library (+ axe a11y) |
| `pnpm lint` / `pnpm typecheck` | ESLint / `tsc` |
| `pnpm build-storybook` | Static docs site |
| `pnpm screenshots` | Capture Storybook example screenshots |

## Package exports

| Export | Path |
| --- | --- |
| Components + tokens | `@ianthina/ui` |
| Full CSS | `@ianthina/ui/styles.css` |
| Tokens CSS only | `@ianthina/ui/tokens.css` |
| Theme CSS | `@ianthina/ui/theme.css` |
| Tailwind theme map | `@ianthina/ui/tailwind` |
| RainbowKit theme | `@ianthina/ui/rainbowkit` |

## Local development

```bash
pnpm install
pnpm test
pnpm build
pnpm build-storybook
```

Built with Radix primitives, Lucide icons, TypeScript, and a geometric quant visual language for Monad.
