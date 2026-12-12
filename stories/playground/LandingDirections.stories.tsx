import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Logo,
  LiveShell,
  ChamberMeter,
  ToolTrace,
  AgentSnippet,
  Badge,
  Button,
  type ToolStep,
  shellGeometry40,
  fittedChambers,
  fitPoints,
  pointsToPath,
  PHI,
  SPIRAL_B,
} from "../../src";

/**
 * Three landing directions for Brandon to pick. Playground routes only —
 * the shipped Hub landing is unchanged until a direction is chosen.
 *
 * /landing-a  Swiss Quant
 * /landing-b  Engineering Drawing
 * /landing-c  Instrument Terminal
 */

const meta: Meta = {
  title: "Playground/Landing directions",
  parameters: { layout: "fullscreen" },
};
export default meta;

type Dir = "a" | "b" | "c";

function DirectionNav({ current, onNavigate }: { current: Dir; onNavigate: (d: Dir) => void }) {
  const links: { id: Dir; label: string; path: string }[] = [
    { id: "a", label: "Swiss Quant", path: "/landing-a" },
    { id: "b", label: "Engineering Drawing", path: "/landing-b" },
    { id: "c", label: "Instrument Terminal", path: "/landing-c" },
  ];
  return (
    <nav className="ia-ld-nav" aria-label="Landing directions">
      <Logo variant="lockup" tone={current === "c" ? "dark" : "light"} size={28} />
      <div className="ia-ld-nav-links">
        {links.map((l) => (
          <a
            key={l.id}
            href={l.path}
            aria-current={current === l.id ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(l.id);
            }}
          >
            {l.path}
          </a>
        ))}
      </div>
    </nav>
  );
}

/** Annotated construction diagram — golden spiral sampled every 40°. */
function ConstructionDiagram({
  size = 360,
  annotated = true,
  strokeMode = false,
  className,
}: {
  size?: number;
  annotated?: boolean;
  strokeMode?: boolean;
  className?: string;
}) {
  const geo = React.useMemo(() => shellGeometry40(), []);
  const { polygons, transform } = React.useMemo(() => fittedChambers(geo, size, 28), [geo, size]);
  const wallPts = React.useMemo(() => geo.points.map(transform.map), [geo, transform]);
  const wallPath = pointsToPath(wallPts, false);
  const spiralSamples = React.useMemo(() => {
    const raw = geo.samples;
    const all = [...raw, [0, 0] as const];
    const fit = fitPoints(all, size, size, 28);
    return raw.map(fit.map);
  }, [geo, size]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Faceted shell construction — golden spiral, 40° samples"
    >
      {!strokeMode
        ? polygons.map((pts, i) => (
            <polygon
              key={i}
              points={pts}
              fill={i < 7 ? "rgba(123,78,255,0.14)" : "transparent"}
              stroke="#16122A"
              strokeWidth={1}
            />
          ))
        : null}

      {strokeMode ? (
        <>
          <path
            d={wallPath}
            className="ia-ld-eng-stroke ia-ld-eng-stroke--draw"
            pathLength={1}
            style={{ animationDelay: "0.1s" }}
          />
          {geo.chambers.map((c, i) => {
            const mapped = c.map(transform.map);
            const d = pointsToPath([mapped[0]!, mapped[3]!], false);
            return (
              <path
                key={`s-${i}`}
                d={d}
                className="ia-ld-eng-stroke ia-ld-eng-stroke--draw"
                pathLength={1}
                style={{ animationDelay: `${0.25 + i * 0.08}s` }}
              />
            );
          })}
          {polygons.map((pts, i) => (
            <polygon
              key={`f-${i}`}
              points={pts}
              className="ia-ld-eng-stroke ia-ld-eng-stroke--draw ia-ld-eng-stroke--violet"
              pathLength={1}
              style={{ animationDelay: `${1.1 + i * 0.05}s`, fill: "none" }}
            />
          ))}
        </>
      ) : (
        <path d={wallPath} fill="none" stroke="#7B4EFF" strokeWidth={1.5} />
      )}

      {annotated && !strokeMode
        ? spiralSamples.slice(2).map((p, i) => {
            const [x, y] = p;
            const prev = spiralSamples[i + 1];
            if (!prev) return null;
            const mid: [number, number] = [(x + prev[0]) / 2, (y + prev[1]) / 2];
            return (
              <g key={`ann-${i}`}>
                <circle cx={x} cy={y} r={2} fill="#7B4EFF" />
                {i % 3 === 0 ? (
                  <text
                    x={mid[0] + 6}
                    y={mid[1]}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize={8}
                    fill="#5C556B"
                  >
                    40°
                  </text>
                ) : null}
              </g>
            );
          })
        : null}

      {annotated && !strokeMode ? (
        <>
          <line
            x1={24}
            y1={size - 36}
            x2={120}
            y2={size - 36}
            stroke="#5C556B"
            strokeWidth={0.75}
          />
          <text x={24} y={size - 22} fontFamily="JetBrains Mono, monospace" fontSize={9} fill="#5C556B">
            {`r(theta)=e^(b*theta)  b=ln(phi)/(pi/2)~${SPIRAL_B.toFixed(4)}`}
          </text>
          <text x={24} y={size - 10} fontFamily="JetBrains Mono, monospace" fontSize={9} fill="#5C556B">
            {`phi=${PHI.toFixed(5)}  step=40deg  septa k->k-9`}
          </text>
        </>
      ) : null}

      {strokeMode ? (
        <>
          <line x1={40} y1={28} x2={160} y2={28} className="ia-ld-eng-dim" />
          <text x={42} y={22} className="ia-ld-eng-dim-text">
            Ø construction · 40° sample
          </text>
          <line
            x1={size - 48}
            y1={60}
            x2={size - 48}
            y2={size - 60}
            className="ia-ld-eng-dim"
            markerStart="url(#dim)"
          />
          <text
            x={size - 44}
            y={size / 2}
            className="ia-ld-eng-dim-text"
            transform={`rotate(90 ${size - 44} ${size / 2})`}
          >
            11 chambers
          </text>
        </>
      ) : null}
    </svg>
  );
}

/* ───────── A · Swiss Quant ───────── */

function SwissQuant({ onNavigate }: { onNavigate?: (d: Dir) => void }) {
  return (
    <div className="ia-ld ia-ld-swiss" data-route="/landing-a">
      {onNavigate ? <DirectionNav current="a" onNavigate={onNavigate} /> : (
        <nav className="ia-ld-nav" aria-label="Brand">
          <Logo variant="lockup" tone="light" size={28} />
          <span
            style={{
              marginLeft: "auto",
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 11,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#7A738C",
            }}
          >
            /landing-a · swiss quant
          </span>
        </nav>
      )}
      <div className="ia-ld-swiss-grid">
        <section className="ia-ld-swiss-brand">
          <div className="ia-ld-swiss-diagram-meta">Direction A · Swiss Quant</div>
          <h1>Hybrid accounts. Measured exposure.</h1>
          <p>
            Quantum-safe posture for Monad — ECDSA + ML-DSA-44, sealed chamber by chamber.
            Numbers first. Geometry as proof.
          </p>
          <a className="ia-ld-swiss-cta" href="#scan">
            Open Scan →
          </a>
        </section>

        <section className="ia-ld-swiss-metrics" aria-label="Key metrics">
          <div className="ia-ld-swiss-metric">
            <div className="ia-ld-swiss-metric-value ia-ld-swiss-metric-value--signal">0x12</div>
            <div className="ia-ld-swiss-metric-label">
              ML-DSA-44 precompile address on Monad
            </div>
            <span className="ia-ld-swiss-metric-note">spec · fixed</span>
          </div>
          <div className="ia-ld-swiss-metric">
            <div className="ia-ld-swiss-metric-value">61%</div>
            <div className="ia-ld-swiss-metric-label">
              Watched EOAs still ECDSA-only in the sample set
            </div>
            <span className="ia-ld-swiss-metric-note">illustrative · not live mainnet</span>
          </div>
          <div className="ia-ld-swiss-metric">
            <div className="ia-ld-swiss-metric-value">40°</div>
            <div className="ia-ld-swiss-metric-label">
              Spiral sample step for the brand shell construction
            </div>
            <span className="ia-ld-swiss-metric-note">geometry rule</span>
          </div>
        </section>

        <section className="ia-ld-swiss-diagram">
          <div className="ia-ld-swiss-diagram-meta">Fig. 01 · shell construction</div>
          <ConstructionDiagram size={340} annotated />
          <div className="ia-ld-swiss-diagram-meta">
            Outer wall = golden spiral chords · septa join one turn inward
          </div>
        </section>
      </div>
    </div>
  );
}

/* ───────── B · Engineering Drawing ───────── */

function EngineeringDrawing({ onNavigate }: { onNavigate?: (d: Dir) => void }) {
  return (
    <div className="ia-ld ia-ld-eng" data-route="/landing-b">
      {onNavigate ? <DirectionNav current="b" onNavigate={onNavigate} /> : (
        <nav className="ia-ld-nav" aria-label="Brand" style={{ background: "#EDE9DF", borderColor: "#1A1A1A" }}>
          <Logo variant="lockup" tone="light" size={28} />
          <span
            style={{
              marginLeft: "auto",
              fontFamily: "IBM Plex Mono, monospace",
              fontSize: 11,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            /landing-b · engineering drawing
          </span>
        </nav>
      )}
      <div className="ia-ld-eng-sheet">
        <header className="ia-ld-eng-titleblock">
          <div>
            <strong>Ianthina Labs</strong>
            SHELL MARK · CONSTRUCTION
          </div>
          <div>
            DWG NO.
            <br />
            IA-UI-0.4.2-B
            <br />
            SCALE 1:1 · SHEET 1/1
          </div>
          <div>
            MATERIAL
            <br />
            SVG / PARAMETRIC
            <br />
            STEP 40°
          </div>
          <div>
            REV A
            <br />
            DATE 2026-12-12
            <br />
            DRAWN · SYSTEM
          </div>
        </header>

        <div className="ia-ld-eng-body">
          <div className="ia-ld-eng-canvas">
            <ConstructionDiagram size={420} annotated={false} strokeMode />
          </div>
          <aside className="ia-ld-eng-details">
            <div className="ia-ld-eng-detail">
              <div className="ia-ld-eng-detail-code">DETAIL A — SCAN</div>
              <h3>Exposure instrument</h3>
              <p>
                ECDSA share, hybrid readiness, Guard attachment — chamber meters per account,
                not a chat prompt.
              </p>
            </div>
            <div className="ia-ld-eng-detail">
              <div className="ia-ld-eng-detail-code">DETAIL B — MIGRATE</div>
              <h3>Plan → simulate → seal</h3>
              <p>
                Agent drafts the upgrade; human approves. ML-DSA-44 lands at precompile 0x12.
              </p>
            </div>
            <div className="ia-ld-eng-detail">
              <div className="ia-ld-eng-detail-code">DETAIL C — GUARD</div>
              <h3>Agents as first-class users</h3>
              <p>
                Policy rings are chamber meters. Kill switch is instant and audited.
              </p>
            </div>
            <div className="ia-ld-eng-detail">
              <div className="ia-ld-eng-detail-code">NOTES</div>
              <h3>Construction rule</h3>
              <p>
                r(θ)=e^(bθ) with b=ln(φ)/(π/2). Sample every 40°. Septum k → k−9.
                Master marks in docs/brand remain hand-tuned.
              </p>
            </div>
          </aside>
        </div>

        <footer className="ia-ld-eng-footer">
          <span>IANTHINA LABS · UI SYSTEM · DO NOT SCALE</span>
          <span>THIRD ANGLE PROJECTION · UNLESS OTHERWISE SPECIFIED</span>
          <span>TOL ±0.5px</span>
        </footer>
      </div>
    </div>
  );
}

/* ───────── C · Instrument Terminal ───────── */

const TERM_STEPS_INIT: ToolStep[] = [
  { id: "1", label: "resolve ENS", status: "done", durationMs: 180, args: { name: "vitalik.eth" } },
  { id: "2", label: "scan EOAs", status: "running", detail: "4 accounts · ECDSA share" },
  { id: "3", label: "score hybrid gap", status: "pending" },
  { id: "4", label: "draft migrate plan", status: "pending" },
];

function InstrumentTerminal({ onNavigate }: { onNavigate?: (d: Dir) => void }) {
  const [steps, setSteps] = React.useState<ToolStep[]>(TERM_STEPS_INIT);
  const [progress, setProgress] = React.useState(0.28);
  const [tick, setTick] = React.useState(18_442_901);

  React.useEffect(() => {
    const block = window.setInterval(() => setTick((t) => t + 1), 1800);
    return () => window.clearInterval(block);
  }, []);

  React.useEffect(() => {
    const t1 = window.setTimeout(() => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "2"
            ? { ...step, status: "done", durationMs: 940, result: { ecdsa: 0.71, accounts: 4 } }
            : step.id === "3"
              ? { ...step, status: "running" }
              : step,
        ),
      );
      setProgress(0.55);
    }, 1600);
    const t2 = window.setTimeout(() => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "3"
            ? { ...step, status: "done", durationMs: 420, result: { gap: 0.59 } }
            : step.id === "4"
              ? { ...step, status: "running", detail: "3 wallets → hybrid" }
              : step,
        ),
      );
      setProgress(0.78);
    }, 3200);
    const t3 = window.setTimeout(() => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "4"
            ? { ...step, status: "done", durationMs: 610, result: { planId: "mig-0x9f" } }
            : step,
        ),
      );
      setProgress(1);
    }, 5000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  const phase =
    progress >= 1 ? "plan ready" : progress >= 0.78 ? "drafting" : progress >= 0.55 ? "scoring" : "scanning";

  return (
    <div className="ia-ld ia-ld-term" data-route="/landing-c">
      <div className="ia-ld-term-shell">
        <div className="ia-ld-term-top">
          <span className="ia-ld-wordmark">Ianthina</span>
          <span style={{ color: "rgba(247,245,252,0.45)" }}>LABS</span>
          <span className="ia-ld-term-status" style={{ marginLeft: 12 }}>
            <span className="ia-ld-term-status-dot" aria-hidden />
            agent live · {phase}
          </span>
          {onNavigate ? (
            <div className="ia-ld-nav-links" style={{ marginLeft: "auto" }}>
              <a href="/landing-a" onClick={(e) => { e.preventDefault(); onNavigate("a"); }}>/landing-a</a>
              <a href="/landing-b" onClick={(e) => { e.preventDefault(); onNavigate("b"); }}>/landing-b</a>
              <a href="/landing-c" aria-current="page" onClick={(e) => { e.preventDefault(); onNavigate("c"); }}>/landing-c</a>
            </div>
          ) : (
            <span style={{ marginLeft: "auto", fontSize: 11, color: "rgba(247,245,252,0.4)" }}>
              /landing-c · instrument terminal
            </span>
          )}
        </div>

        <div className="ia-ld-term-ticker" aria-label="Market ticker">
          <span>
            MONAD <strong>{tick.toLocaleString()}</strong>
          </span>
          <span>
            GAS <strong>31 gwei</strong>
          </span>
          <span>
            ML-DSA <strong>0x12</strong>
          </span>
          <span>
            ECDSA-ONLY (sample) <strong>61%</strong>
          </span>
          <span>
            GUARD AGENTS <strong>2 live</strong>
          </span>
        </div>

        <div className="ia-ld-term-panes">
          <aside className="ia-ld-term-pane">
            <div className="ia-ld-term-pane-h">
              <span>Products</span>
              <span>6</span>
            </div>
            <div className="ia-ld-term-pane-body" style={{ padding: 0 }}>
              {[
                ["Scan", "exposure"],
                ["Migrate", "active"],
                ["Guard", "2 live"],
                ["Vault", "queue 3"],
                ["Account", "hybrid"],
                ["Sunset", "T−14d"],
              ].map(([name, meta], i) => (
                <div key={name} className="ia-ld-term-nav-item" data-active={i === 0}>
                  <span>{name}</span>
                  <span style={{ color: "rgba(247,245,252,0.35)" }}>{meta}</span>
                </div>
              ))}
            </div>
          </aside>

          <section className="ia-ld-term-pane">
            <div className="ia-ld-term-pane-h">
              <span>Active run</span>
              <Badge tone="accent">{phase}</Badge>
            </div>
            <div className="ia-ld-term-pane-body">
              <h1 className="ia-ld-term-run-title">scan vitalik.eth</h1>
              <p className="ia-ld-term-run-sub">
                Operator intent received. Tool steps stream below — approve when the migrate plan
                seals. No empty prompt box.
              </p>
              <ToolTrace steps={steps} />
              <div style={{ marginTop: 12 }}>
                <AgentSnippet
                  language="mcp"
                  title="agent twin"
                  code={`tools.call("scan.ens", {\n  name: "vitalik.eth",\n  chain: "monad-testnet"\n})`}
                />
              </div>
            </div>
          </section>

          <section className="ia-ld-term-pane">
            <div className="ia-ld-term-pane-h">
              <span>Seal</span>
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <div
              className="ia-ld-term-pane-body"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <LiveShell
                size={160}
                progress={progress}
                state={progress >= 1 ? "success" : "working"}
                staticFallback={false}
              />
              <ChamberMeter value={progress} size={64} label="chamber fill" />
              <div style={{ textAlign: "center", fontSize: 11, color: "rgba(247,245,252,0.5)" }}>
                chambers {Math.round(progress * 11)} / 11
                <br />
                {progress >= 1 ? "plan ready for approve" : "filling under active tools"}
              </div>
              <Button variant="primary" disabled={progress < 1} style={{ width: "100%" }}>
                {progress >= 1 ? "Review migrate plan" : "Waiting on tools…"}
              </Button>
            </div>
          </section>
        </div>

        <footer className="ia-ld-term-foot">
          <span>IANTHINA · INSTRUMENT · v0.4.2</span>
          <span>MONAD TESTNET · ML-DSA-44 @ 0x12</span>
          <span>⌘K INTENT</span>
        </footer>
      </div>
    </div>
  );
}

/* ───────── Router playground ───────── */

function DirectionsRouter({ initial = "a" as Dir }: { initial?: Dir }) {
  const [dir, setDir] = React.useState<Dir>(initial);
  if (dir === "a") return <SwissQuant onNavigate={setDir} />;
  if (dir === "b") return <EngineeringDrawing onNavigate={setDir} />;
  return <InstrumentTerminal onNavigate={setDir} />;
}

export const LandingA: StoryObj = {
  name: "A · Swiss Quant (/landing-a)",
  render: () => <SwissQuant />,
};
export const LandingB: StoryObj = {
  name: "B · Engineering Drawing (/landing-b)",
  render: () => <EngineeringDrawing />,
};
export const LandingC: StoryObj = {
  name: "C · Instrument Terminal (/landing-c)",
  render: () => <InstrumentTerminal />,
};
export const Router: StoryObj = {
  name: "Router (a/b/c)",
  render: () => <DirectionsRouter />,
};
