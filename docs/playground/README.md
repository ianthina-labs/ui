# Ianthina UI v0.4 playground

Flagship agent-native screens live in Storybook:

| Screen | Story ID |
| --- | --- |
| Hub landing + LiveShell hero + IntentBar + ticker | `playground-agent-native--hub-landing` |
| Migrate agent run (intent → plan → simulate → approve → seal) | `playground-agent-native--agent-run` |
| Guard agent registry | `playground-agent-native--guard-registry` |
| Scan result + agent explanation | `playground-agent-native--scan-result` |
| Landing A · Swiss Quant | `playground-landing-directions--landing-a` (`/landing-a`) |
| Landing B · Engineering Drawing | `playground-landing-directions--landing-b` (`/landing-b`) |
| Landing C · Instrument Terminal | `playground-landing-directions--landing-c` (`/landing-c`) |
| **Composed landing (chosen)** | `playground-landing--composed` (`/landing`) |

```bash
pnpm storybook
pnpm screenshots   # → docs/screenshots/v0.4/
node scripts/landing-screenshots.mjs       # → docs/screenshots/landing-directions/
node scripts/landing-page-screenshots.mjs  # → docs/screenshots/landing/
```

v0.4.3: Swiss Quant hero + live agent run inset. Exports: `LandingHeroQuant`, `MetricColumn`, `ShellConstructionFigure`, `LiveRunSection`, `ProductIndex`, `LandingHowItWorks`, `LandingNav`, `Footer`.
