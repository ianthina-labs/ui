# Ianthina UI — Design System (v0.2)

Geometric · quant · arithmetic. An instrument panel for quantum-safe security on Monad.  
Own identity — not a macOS clone, not a “web3 landing,” not vibe-coded chrome.

## References

| Source | Takeaways |
| --- | --- |
| Hyperliquid / pro trading UIs | Dense tables, hairline grids, mono numbers, calm dark field |
| Bloomberg Terminal (modernized) | Modular panes, uppercase metadata labels, data over decoration |
| Jane Street / Swiss typography | Strict grid, grotesk + mono pairing, restraint |
| Teenage Engineering | Sharp corners, thin line motifs, technical ornament only |
| Engineering schematics | Crop marks, chambered geometry, measurable structure |
| [monad.xyz](https://monad.xyz) | Violet accent adjacent to `#836EF9`; Inter; accent used sparingly |

## Principles

1. **Neutral first (~95%).** Surfaces and text are cool-tinted grayscale. Violet `#7B4EFF` only for focus, selection, primary action, active nav, and key data highlights.
2. **No slop.** No purple background gradients, glows, blobs, glassmorphism, emoji icons, icon-in-circle cards, fake stats, hype copy, soft “AI” radii, or OS imitation.
3. **Visible modular grid.** Regions divided by 1px hairlines — like a technical drawing or quant terminal.
4. **Sharp geometry.** Radius **0–2px**. Square controls. Corner ticks / crop marks on key panels. The logo’s faceted chambered spiral is the only decorative motif (thin line art).
5. **Mono-forward.** Numbers, addresses, hashes, table headers, and metadata are mono. Grotesk for readable UI prose. Outfit only for the wordmark.
6. **Data over hero.** Tables, key-value grids, numeric readouts, sparklines. Real loading / empty / error states on every surface.
7. **Dark is the hero theme.** Light is first-class and tuned separately (not inverted).

## Do / Don’t

| Do | Don’t |
| --- | --- |
| Near-black ink canvas, hairline panes | Traffic lights, vibrancy, macOS toolbars |
| Solid violet primary button | Gradient fills, glow buttons |
| Lucide 16px, 1.5 stroke, mono | Multicolor emoji / filled blobs |
| `0–2px` radius | `rounded-2xl` / pill everything |
| Uppercase mono metadata labels | Marketing feature cards with icon circles |
| 100–150ms ease-out / linear | Bounce, spring scale, long fades |

## Color

### Neutrals (cool / violet-tinted)

| Step | Hex | Role |
| --- | --- | --- |
| 0 | `#FFFFFF` | Light elevated |
| 50 | `#F7F5FC` | Light bg / dark text |
| 100 | `#EFECF6` | Light sunken |
| 200 | `#E2DEEC` | Hairline strong (light) / skeleton |
| 300 | `#CBC5D6` | Border strong |
| 400 | `#A59DB5` | Disabled |
| 500 | `#7A738C` | Tertiary |
| 600 | `#5C556B` | Secondary (light) |
| 700 | `#3F3A4C` | Pane (dark elevated mid) |
| 800 | `#16122A` | Ink / dark elevated |
| 900 | `#110E1C` | Near-black (hero dark bg) |
| 950 | `#0A0812` | Deepest inset |

**Dark hero:** bg `#110E1C`, elevated `#16122A`, sunken `#0A0812`, hairlines `rgba(247,245,252,.10)`.  
**Light:** bg `#F7F5FC`, elevated `#FFFFFF`, sunken `#EFECF6`, hairlines `rgba(22,18,42,.12)`.

### Violet accent

| Step | Hex |
| --- | --- |
| 50–400 | `#F3EFFF` … `#8B6FFF` |
| **500** | `#7B4EFF` primary |
| Monad | `#836EF9` |
| 600–950 | `#6C4CF1` … `#2A1A7A` |

Accent only: focus ring, selected row/nav, primary CTA, links, critical numeric highlight, logo facets.

### Semantic (muted)

Success / warning / danger / info — desaturated, used sparingly for status chips and banners.

## Typography

| Role | Family |
| --- | --- |
| UI | Inter (or Geist Sans) → system grotesk |
| Mono | Geist Mono / JetBrains Mono — **all numbers, addresses, hashes, table headers, metadata** |
| Wordmark | Outfit only |

**Scale (px):** 11, 12, **13**, 15, 17, 20, 24, 32, 44  
**Weights:** 400, 500, 600  
**Metadata:** uppercase, letter-spaced, **11px mono**  
**Figures:** `tabular-nums` everywhere  
**Notation:** ≈ Δ σ ∑ and units in mono where meaningful

## Layout

- **4px grid**, visibly expressed with hairlines
- Control height: **28** (24 / 32)
- Radius: **0** default · **2px** max on controls/panels · pills only for status dots if needed
- Borders: 1px alpha hairlines; elevation only for floating menus/palettes (`0 0 0 1px` + soft shadow)
- Corner ticks on `Panel` (2–3px L marks at corners)
- Motion: **100–150ms** linear or ease-out; number ticks allowed; `prefers-reduced-motion` respected

## Icons & motif

- Lucide 16×16, stroke 1.5, `currentColor`
- Faceted spiral used as thin line dividers / empty-state / spinner — never filled purple blobs

## Hub architecture

All products share one shell across microfrontends:

| Path | Product |
| --- | --- |
| `/` | Landing |
| `/app` | Core accounts |
| `/sunset` | Recovery |
| `/scan` | Exposure |
| `/migrate` | Migration |
| `/vault` | Multisig |
| `/guard` | Agent guardrails |

**`SideNav`** — persistent left rail: logo + wordmark; grouped collapsible product sections with sub-items; Docs / GitHub / Settings; wallet + network at bottom; collapsed icon-only mode; mobile drawer; **Cmd+K** command palette.

**`HubShell`** — SideNav + top bar (breadcrumb, Cmd+K trigger, network badge, WalletButton) + content. Apps pass `current` so it feels like one app.

**`navigation` config** — single source of products, paths, sub-items.

## Accessibility

WCAG AA (axe `color-contrast` on in a real browser), keyboard nav for SideNav / Cmd+K / menus, visible square focus rings.

## Packaging

- CSS variables + Tailwind v4 `@theme` (`theme.css`)
- Built `dist/` committed for reliable `github:ianthina-labs/ui#v0.2.0` installs without optional peer types
- RainbowKit is an optional peer; types are ambient so DTS/build does not require it
