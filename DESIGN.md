# Ianthina UI — Design System (v0.4 Agent-native)

**Operate by talking.** Humans and AI agents share one surface: Intent → Plan → Trace → Approve → Seal. The geometric shell remains the brand; energy comes from agent state, not decoration.

Keep from v0.3: faceted shell geometry, violet/Monad palette, Instrument density inside apps, Schematic construction graphics, no template gradients / emoji / glassmorphism / slop.

## North star

Ianthina is operated by **intent**. The UI shows what the agent is thinking and doing; the human **approves**. Every primary action also exposes a copyable machine snippet (MCP / API) so agents can do the same thing programmatically.

## References (what we took)

| Source | What earned a place | What we rejected |
| --- | --- | --- |
| [Linear](https://linear.app) / Asks | Quiet command entry, issue-grade density, keyboard-first; agent as a peer in the product, not a chat toy | Issue-tracker chrome as brand |
| [Vercel v0](https://v0.dev) | Generative preview → iterate loop; chat session as a working surface ([v0 vs Cursor](https://vercel.com/i/v0-vs-cursor)) | Generative UI kits as the product look |
| [Cursor](https://cursor.com) | Streaming agent + visible tool/call steps; composer as primary entry | IDE scaffolding and pane clutter |
| [Raycast AI](https://www.raycast.com) | Instant command bar, suggestion chips, launcher gravity | Floating OS chrome |
| [Perplexity](https://www.perplexity.ai) / [Computer](https://www.perplexity.ai/hub/blog/introducing-perplexity-computer) | Answer-engine intent bar; agents that *do* tasks, not only answer | Citation-card overload in app chrome |
| [OpenAI Operator / ChatGPT agent](https://openai.com) | Human-in-the-loop approval as the hero moment | Soft consumer chat bubbles as default |
| Arc Max | Ambient AI that proposes; user confirms | Browser-only metaphors |
| Rabbit | Hardware-like presence for an always-on agent | Toy anthropomorphism |
| Teenage Engineering | Product as instrument: sharp geometry, tactile controls, confident type | Neon novelty for its own sake |
| Hyperliquid | Pro terminal density, live tickers, zero fluff | Pure dark-finance sameness |
| Phantom / Family | Wallet trust cues, clear signing posture | Rounded “friendly crypto” kitsch |
| [Rauno Freiberg](https://rauno.me/craft) / [interfaces.rauno.me](https://interfaces.rauno.me/) | Interaction ≤ ~200ms; interruptible motion; novelty spent once; craft in code ([Invisible Details](https://every.to/p/invisible-details-of-interaction-design)) | Decorative animation on frequent controls |
| [Paco Coursey](https://paco.me) | Precision transitions, shared-element feel, restraint | Motion as wallpaper |
| Dribbble/Behance “AI agent dashboard” / “crypto terminal” | Live traces, agent registries, plan cards as composition ideas | Soft purple glows, orb heroes, glass cards |

## Directions (v0.4 layers)

| Layer | Role |
| --- | --- |
| **Intent** | `IntentBar` is the hero input everywhere. ⌘K opens it (replaces plain CommandPalette as primary entry). |
| **Agent** | `AgentDock` — conversation, streaming reasoning summary, `ToolTrace`, chamber spiral fill. |
| **Approval** | `PlanCard` / `ActionCard` — before/after posture, cost, risk, gas; Simulate / Approve & sign / Edit. |
| **Presence** | `LiveShell` — faceted shell that breathes, thinks, seals; hero + tiny avatar. Static SVG fallback. |
| **Pulse** | `LiveFeed` / `Ticker` — Monad blocks + agent activity. |
| **Registry** | Guard: agents as first-class users — facet identicon, policy chamber meter, kill switch. |
| **Depth** | Layered surfaces, earned “protected” luminance, grain/dot-grid canvas, bold landing type + dense mono data. |
| **Machine** | `AgentSnippet` on every action — copyable MCP/API payload. |

## Construction rule (unchanged)

Outer wall samples a golden logarithmic spiral \(r(\theta)=e^{b\theta}\) every **40°** (marks **60°**). Septa join \(k \to k-9\). See `src/geometry/shell.ts` and `SHELL_DEVIATION_NOTES`.

```ts
import { shellGeometry40, LiveShell } from "@ianthina/ui";
```

## Tokens

| Token | Value |
| --- | --- |
| Ink / near-black / off-white | `#16122A` / `#110E1C` / `#F7F5FC` |
| Primary / Monad | `#7B4EFF` / `#836EF9` |
| Protected luminance | `rgba(123,78,255,0.10–0.18)` fill + 1px facet edge — never a blur glow |
| Depth | `--ia-elev-0…3`, grain SVG noise, optional dot-grid |
| Radii | Panels `0`; controls `2px` |
| Type | Landing display **40 / 56 / 72**; app UI 12–16; mono for data |
| UI / mono / wordmark | Inter / Geist Mono / Outfit |
| Motion | Instant 90 · Fast 120 · Base 160 · Emphatic 220 · Spring `stiffness 420, damping 36` |
| Agent states | `idle` breath · `thinking` shimmer · `working` chamber chase · `success` seal · `danger` pulse |

Respect `prefers-reduced-motion`: collapse springs to opacity/instant swaps; LiveShell shows static fill.

## Components (v0.4)

1. **IntentBar** — slash commands, `@` entities (address, ENS, agent, vault), suggestion chips, voice affordance, streaming state.
2. **AgentDock** — right rail in HubShell; ToolTrace steps with status/timing/expandable args.
3. **PlanCard / ActionCard** — interactive approval cards.
4. **LiveShell** — SVG (default) + optional R3F scene when `three` peers present; static SVG fallback.
5. **Motion** — `motionTokens`, `StreamingText`, `TickNumber`, `Stagger`, `Magnetic`, `FacetWipe`.
6. **LiveFeed / Ticker** — blocks + agent ops.
7. **AgentRegistry** — Guard roster with facet identicon + policy ring + kill.
8. **AgentSnippet** — machine-readable twin of UI actions.

## Anti-patterns (still banned)

Purple template gradients as backgrounds · glassmorphism stacks · emoji · orb-with-glow “AI” clichés · fake stats · rounded-2xl card farms · multi-layer drop shadows · motion that cannot be interrupted or that exceeds ~220ms for routine UI.

## Critique bar

Would a top studio post this on Dribbble? If the first viewport still reads as a quiet schematic brochure after removing the agent, energy failed. If it reads as generic AI chrome after removing the shell, identity failed.
