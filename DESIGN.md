# Ianthina UI — Design System (v0.3 Hybrid)

**Instrument** app UI + **Schematic** brand graphics + opt-in **Swiss editorial** numerals.

## Directions (owned hybrid)

| Layer | Direction | Use |
| --- | --- | --- |
| App UI | Instrument (A) | Dense, quiet HubShell / tables / inspectors. Hyperliquid / Linear vein. |
| Brand graphics | Schematic (B) | Construction drawings, annotations, facet icons from shell geometry. |
| Landing / audits | Swiss editorial (C) | `<StatNumeral variant="editorial">` only — never default in app chrome. |

## Construction rule

Outer wall samples a golden logarithmic spiral \(r(\theta)=e^{b\theta}\) every **40°** and joins samples with straight chords (= facets). Septa join vertex \(k\) to \(k-9\) (one full turn inward). Small marks use **60°** steps.

```ts
import { shellGeometry40, shellGeometry60, SHELL_DEVIATION_NOTES } from "@ianthina/ui";
```

Master brand SVGs in `docs/brand/` are hand-authored fills. The parametric module matches the *rule*; vertex coords will deviate — see `SHELL_DEVIATION_NOTES`.

## Tokens

| Token | Value |
| --- | --- |
| Ink / near-black / off-white | `#16122A` / `#110E1C` / `#F7F5FC` |
| Primary / Monad | `#7B4EFF` / `#836EF9` |
| Violet use | Protected state, primary action, focus, selection only |
| Exposure ramp | Amber → vermilion (no unexplained traffic-light chips) |
| Radii | Panels `0`; controls `2px` |
| Type scale | 12 / 13 / 14 / 16 / 20 / 28 / 40 / 56 |
| UI font | Inter |
| Mono | Geist Mono / JetBrains Mono — numbers, addresses, hashes, hints only |
| Wordmark | Outfit |
| Schematic | IBM Plex Sans / Mono |
| Editorial | Host Grotesk (+ Space Grotesk fallback) |
| Motion | 120 / 160 / 240 ms · `cubic-bezier(0.2, 0, 0, 1)` |

## 12 system changes (from moodboard)

1. No per-item TESTNET badges — network once (top bar + nav foot).
2. Mono only for numbers / addresses / hashes / keyboard hints.
3. Plain labels; no decorative Σ/σ costume math.
4. KPI cells: tabular numeral + delta + sparkline + chamber meter.
5. One violet accent + one warm exposure ramp.
6. Panels share 1px hairlines; no nested card shadows.
7. Dashboards fill the viewport: chart, table, 360px inspector.
8. Landing: construction hero + live/example numeral + product table.
9. Warnings fold into a status line (e.g. Sunset countdown).
10. Nav: 32px rows, 16px facet icons, 2px violet active rule, collapse to 56px.
11. Addresses: mono + middle truncate; copy on hover/focus.
12. Motion tokens as above; draw-on reserved for brand moments.

## Components (P0)

- `shellGeometry*` / `fittedChambers` — pure TS geometry
- `<Shell>` — mark (violet / mono / outline; auto 60° when small)
- `<FacetIcon>` — 6 product shells + 12 utility glyphs
- `<ChamberMeter>` / `<ChamberLoader>` — spiral + linear; respects reduced motion
- `<StatNumeral variant="editorial">` — opt-in only
- Keep: `HubShell`, `SideNav`, `CommandPalette`, `Panel` · `Window` deprecated

## Usage

```tsx
import "@ianthina/ui/styles.css";
import { HubShell, Shell, ChamberMeter, StatNumeral, FacetIcon } from "@ianthina/ui";

<HubShell current="/scan" theme="dark">…</HubShell>
<Shell size={28} />
<ChamberMeter score={72} />
<StatNumeral variant="editorial" size="hero">128</StatNumeral> {/* landing only */}
```
