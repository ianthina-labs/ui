# Ianthina UI v0.4 playground

Flagship agent-native screens live in Storybook:

| Screen | Story ID |
| --- | --- |
| Hub landing + LiveShell hero + IntentBar + ticker | `playground-agent-native--hub-landing` |
| Migrate agent run (intent → plan → simulate → approve → seal) | `playground-agent-native--agent-run` |
| Guard agent registry | `playground-agent-native--guard-registry` |
| Scan result + agent explanation | `playground-agent-native--scan-result` |

```bash
pnpm storybook
pnpm screenshots   # → docs/screenshots/v0.4/
```

Design notes: see root `DESIGN.md` (v0.4 Agent-native).
