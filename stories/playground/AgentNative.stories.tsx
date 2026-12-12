import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell,
  LiveShell,
  IntentBar,
  AgentDock,
  PlanCard,
  ActionCard,
  AgentSnippet,
  ToolTrace,
  LiveFeed,
  Ticker,
  AgentRegistry,
  StreamingText,
  TickNumber,
  Magnetic,
  Stagger,
  Button,
  WalletButtonUI,
  ProductsTable,
  HowItWorks,
  Footer,
  ChamberMeter,
  Badge,
  type ToolStep,
  type AgentMessage,
  type AgentRecord,
  type LiveFeedItem,
} from "../../src";

const meta: Meta = {
  title: "Playground/Agent native",
  parameters: { layout: "fullscreen" },
};
export default meta;

const SUGGESTIONS = [
  { id: "1", label: "scan vitalik.eth", description: "Exposure + hybrid readiness" },
  { id: "2", label: "migrate my 3 wallets to hybrid", description: "Plan + simulate + sign" },
  { id: "3", label: "give my trading bot $500/day on Guard", description: "Policy ring" },
];

const MENTIONS = [
  { id: "m1", kind: "ens" as const, label: "vitalik.eth", value: "vitalik.eth" },
  { id: "m2", kind: "agent" as const, label: "ops-bot", value: "0xopsbot" },
  { id: "m3", kind: "vault" as const, label: "treasury", value: "vault:treasury" },
  { id: "m4", kind: "address" as const, label: "0xA1…f3", value: "0xA11CE0000000000000000000000000000000f3" },
];

const SLASH = [
  { id: "scan", label: "/scan", description: "Open Scan" },
  { id: "migrate", label: "/migrate", description: "Open Migrate" },
  { id: "guard", label: "/guard", description: "Open Guard" },
];

const TICKER_ITEMS = [
  { id: "t1", label: "MONAD", value: "block 18,442,901" },
  { id: "t2", label: "EXPOSURE", value: "ECDSA 41%" },
  { id: "t3", label: "AGENT", value: "ops-bot 42 MON · within policy" },
  { id: "t4", label: "GAS", value: "31 gwei" },
  { id: "t5", label: "VAULT", value: "queue 3" },
];

const FEED: LiveFeedItem[] = [
  { id: "f1", kind: "block", text: "Monad block 18,442,901 sealed", meta: "2s", timestamp: "12:01:02" },
  { id: "f2", kind: "agent", text: "ops-bot spent 42 MON · within policy", meta: "guard", timestamp: "12:00:48" },
  { id: "f3", kind: "exposure", text: "Scan delta −6% ECDSA on watched set", meta: "scan", timestamp: "12:00:11" },
  { id: "f4", kind: "tx", text: "Migrate simulate ok · 3 wallets", meta: "0xab…91", timestamp: "11:59:40" },
];

function LandingScreen() {
  const [path, setPath] = React.useState("/");
  const [intent, setIntent] = React.useState("");
  return (
    <HubShell
      current={path}
      theme="dark"
      onNavigate={setPath}
      walletSlot={<WalletButtonUI />}
      intentSuggestions={SUGGESTIONS}
      intentMentions={MENTIONS}
      intentSlashCommands={SLASH}
      statusLine={
        <span className="ia-meta" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <LiveShell size={16} progress={0.62} state="idle" />
          agent ready
        </span>
      }
    >
      <div className="ia-landing ia-landing--v4 ia-canvas-grain">
        <div className="ia-landing-ticker">
          <Ticker items={TICKER_ITEMS} speed="normal" />
        </div>
        <div className="ia-landing-hero">
          <div className="ia-landing-copy">
            <div className="ia-meta">ianthina · agent-native</div>
            <h1>Talk to the shell. Approve the seal.</h1>
            <p>
              Humans and agents share one surface. Intent becomes a plan, a trace, a signature —
              protection fills chamber by chamber.
            </p>
            <div className="ia-landing-intent">
              <IntentBar
                size="hero"
                value={intent}
                onValueChange={setIntent}
                suggestions={SUGGESTIONS}
                mentions={MENTIONS}
                slashCommands={SLASH}
                voiceEnabled
                placeholder='Try “migrate my 3 wallets to hybrid”'
                onSubmit={(v) => {
                  if (v.toLowerCase().includes("migrate")) setPath("/migrate");
                  else if (v.toLowerCase().includes("scan")) setPath("/scan");
                  else if (v.toLowerCase().includes("guard")) setPath("/guard");
                }}
              />
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "baseline", marginTop: 8 }}>
              <div>
                <div className="ia-meta">protected accounts</div>
                <TickNumber value={1284} className="ia-display" style={{ fontSize: "var(--ia-text-40)" }} />
              </div>
              <Magnetic>
                <Button variant="primary" onClick={() => setPath("/migrate")}>
                  Run migrate agent
                </Button>
              </Magnetic>
            </div>
          </div>
          <div className="ia-landing-art">
            <div className="ia-landing-shell-stage">
              <LiveShell size={300} progress={0.72} state="thinking" />
              <div className="ia-landing-shell-caption ia-meta">live shell · thinking</div>
            </div>
          </div>
        </div>
        <LiveFeed items={FEED} />
        <div className="ia-landing-section">
          <div className="ia-meta">directory</div>
          <h2>Products</h2>
          <ProductsTable onNavigate={setPath} />
        </div>
        <div className="ia-landing-section">
          <div className="ia-meta">schematic</div>
          <h2>How it works</h2>
          <HowItWorks />
        </div>
        <Footer />
      </div>
    </HubShell>
  );
}

const MIGRATE_STEPS: ToolStep[] = [
  { id: "1", label: "scan", status: "done", durationMs: 820, args: { ens: "3 wallets" }, result: { ecdsa: 0.61 } },
  { id: "2", label: "simulate", status: "done", durationMs: 1140, args: { target: "hybrid" }, result: { ok: true } },
  { id: "3", label: "build tx", status: "running", detail: "Batching 3 account upgrades" },
  { id: "4", label: "await signature", status: "pending" },
];

function AgentRunScreen() {
  const [path, setPath] = React.useState("/migrate");
  const [dockOpen, setDockOpen] = React.useState(true);
  const [phase, setPhase] = React.useState<"plan" | "simulate" | "approve" | "sealed">("plan");
  const [steps, setSteps] = React.useState(MIGRATE_STEPS);
  const [progress, setProgress] = React.useState(0.45);

  const messages: AgentMessage[] = [
    { id: "u1", role: "user", content: "migrate my 3 wallets to hybrid" },
    {
      id: "a1",
      role: "agent",
      content:
        phase === "sealed"
          ? "Sealed. Three accounts now hybrid (ECDSA + ML-DSA-44). Recovery windows armed."
          : "Drafted a migrate plan. Exposure drops 61% → 12%. Gas ≈ 0.18 MON. Waiting on your approve.",
      streaming: phase === "plan",
    },
  ];

  React.useEffect(() => {
    if (phase !== "simulate") return;
    const t = window.setTimeout(() => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "3"
            ? { ...step, status: "done", durationMs: 640, result: { txs: 3 } }
            : step.id === "4"
              ? { ...step, status: "awaiting" }
              : step,
        ),
      );
      setProgress(0.78);
      setPhase("approve");
    }, 1600);
    return () => window.clearTimeout(t);
  }, [phase]);

  const dock = (
    <AgentDock
      open={dockOpen}
      onOpenChange={setDockOpen}
      title="migrate-agent"
      messages={messages}
      reasoningSummary={
        phase === "sealed"
          ? "All chambers sealed. Attestation written."
          : "Comparing ECDSA-only EOAs against hybrid Account blueprint…"
      }
      steps={steps}
      progress={progress}
      footer={
        <AgentSnippet
          language="mcp"
          title="agent twin"
          code={`tools.call("migrate.plan", {\n  wallets: 3,\n  target: "hybrid",\n  chain: "monad-testnet"\n})`}
        />
      }
    >
      <PlanCard
        title="Migrate 3 wallets → hybrid"
        summary="Replace ECDSA EOAs with hybrid accounts. Attest recovery. Keep addresses."
        beforeScore={39}
        afterScore={88}
        costLabel="0.18 MON"
        riskLabel="low"
        gasLabel="~210k × 3"
        simulating={phase === "simulate"}
        onSimulate={() => {
          setPhase("simulate");
          setProgress(0.6);
          setSteps((s) => s.map((step) => (step.id === "3" ? { ...step, status: "running" } : step)));
        }}
        onApprove={() => {
          setSteps((s) => s.map((step) => (step.id === "4" ? { ...step, status: "done", durationMs: 420 } : step)));
          setProgress(1);
          setPhase("sealed");
        }}
        onEdit={() => setPhase("plan")}
      >
        <Stagger>
          <ActionCard
            title="Wallet A · treasury"
            status={phase === "sealed" ? "done" : phase === "approve" ? "ready" : "pending"}
            description="0xA1…f3"
          />
          <ActionCard
            title="Wallet B · ops"
            status={phase === "sealed" ? "done" : "pending"}
            description="0xB2…c9"
          />
          <ActionCard
            title="Wallet C · cold"
            status={phase === "sealed" ? "done" : "pending"}
            description="0xC3…11"
          />
        </Stagger>
      </PlanCard>
    </AgentDock>
  );

  return (
    <HubShell
      current={path}
      theme="dark"
      onNavigate={setPath}
      walletSlot={<WalletButtonUI />}
      agentDock={dock}
      agentDockOpen={dockOpen}
      onAgentDockOpenChange={setDockOpen}
      intentSuggestions={SUGGESTIONS}
      statusLine={
        <span className="ia-meta" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
          <LiveShell
            size={16}
            progress={progress}
            state={phase === "sealed" ? "success" : phase === "simulate" ? "working" : "thinking"}
          />
          {phase}
        </span>
      }
    >
      <div className="ia-instrument ia-canvas-grain">
        <div className="ia-instrument-status">
          <span className="ia-meta">migrate · agent run</span>
          <Badge tone="accent">{phase}</Badge>
          <div style={{ flex: 1 }} />
          <ChamberMeter value={progress} size={36} label="seal" />
        </div>
        <div className="ia-agent-run-canvas">
          <div style={{ display: "grid", gap: "1rem", minWidth: 0 }}>
            <div>
              <div className="ia-meta">intent</div>
              <h2 style={{ margin: "0.25rem 0", fontFamily: "var(--ia-font-display)", fontSize: "var(--ia-text-28)" }}>
                migrate my 3 wallets to hybrid
              </h2>
              <p style={{ color: "var(--ia-fg-secondary)", margin: 0 }}>
                <StreamingText
                  text="Agent drafted a plan. Simulate freely — Approve & sign is the seal."
                  streaming={phase === "plan"}
                />
              </p>
            </div>
            <ToolTrace steps={steps} />
            <AgentSnippet
              language="json"
              code={JSON.stringify({ intent: "migrate", wallets: 3, target: "hybrid", phase }, null, 2)}
            />
          </div>
          <div className="ia-agent-run-shell">
            <LiveShell
              size={160}
              progress={progress}
              state={phase === "sealed" ? "success" : phase === "simulate" ? "working" : "thinking"}
            />
            <div className="ia-meta">seal · {Math.round(progress * 100)}%</div>
            <ChamberMeter value={progress} size={48} label="progress" />
          </div>
        </div>
      </div>
    </HubShell>
  );
}

const AGENTS: AgentRecord[] = [
  {
    id: "1",
    name: "ops-bot",
    address: "0x0p5b071a0000000000000000000000000000a1",
    policyLimit: 500,
    policySpent: 42,
    lastAction: "spent 42 MON on route",
    status: "active",
  },
  {
    id: "2",
    name: "vault-sweeper",
    address: "0x5wee9e120000000000000000000000000000b2",
    policyLimit: 200,
    policySpent: 180,
    lastAction: "queued recovery ping",
    status: "active",
  },
  {
    id: "3",
    name: "scan-watcher",
    address: "0x5ca001000000000000000000000000000000c3",
    policyLimit: 50,
    policySpent: 8,
    lastAction: "flagged ECDSA drift",
    status: "paused",
  },
];

function GuardRegistryScreen() {
  const [path, setPath] = React.useState("/guard");
  const [agents, setAgents] = React.useState(AGENTS);
  return (
    <HubShell current={path} theme="dark" onNavigate={setPath} walletSlot={<WalletButtonUI />}>
      <div className="ia-instrument">
        <div className="ia-instrument-status">
          <span className="ia-meta">guard · agent registry</span>
          <Badge tone="accent">{agents.filter((a) => a.status === "active").length} live</Badge>
        </div>
        <div style={{ padding: "1rem", display: "grid", gap: "1rem" }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: "var(--ia-font-display)", fontSize: "var(--ia-text-28)" }}>
              Agents as first-class users
            </h2>
            <p style={{ color: "var(--ia-fg-secondary)" }}>
              Policy rings are chamber meters. Kill switch is instant and audited.
            </p>
          </div>
          <AgentRegistry
            agents={agents}
            onKill={(id) =>
              setAgents((list) => list.map((a) => (a.id === id ? { ...a, status: "killed" } : a)))
            }
          />
          <AgentSnippet
            language="mcp"
            code={`tools.call("guard.kill", { agent: "0x0p5b…a1", reason: "operator" })`}
          />
        </div>
      </div>
    </HubShell>
  );
}

function ScanAgentScreen() {
  const [path, setPath] = React.useState("/scan");
  const dock = (
    <AgentDock
      title="scan-agent"
      progress={0.66}
      reasoningSummary="vitalik.eth resolves · 4 EOAs · 2 contracts · hybrid gap on 3"
      messages={[
        { id: "1", role: "user", content: "scan vitalik.eth" },
        {
          id: "2",
          role: "agent",
          content:
            "Exposure is concentrated in three ECDSA EOAs. Recommend migrate plan with vault recovery windows. No Guard policy attached yet.",
          streaming: true,
        },
      ]}
      steps={[
        { id: "1", label: "resolve ENS", status: "done", durationMs: 210 },
        { id: "2", label: "scan", status: "done", durationMs: 980, result: { ecdsa: 0.71 } },
        { id: "3", label: "explain", status: "running" },
      ]}
      footer={
        <AgentSnippet language="mcp" code={`tools.call("scan.ens", { name: "vitalik.eth" })`} />
      }
    />
  );
  return (
    <HubShell
      current={path}
      theme="dark"
      onNavigate={setPath}
      walletSlot={<WalletButtonUI />}
      agentDock={dock}
      agentDockOpen
    >
      <div className="ia-instrument">
        <div className="ia-instrument-status">
          <span className="ia-meta">scan · vitalik.eth</span>
          <Badge tone="warning">exposed</Badge>
        </div>
        <div className="ia-kpi-row">
          {[
            { k: "score", v: 29 },
            { k: "ECDSA", v: 71 },
            { k: "hybrid", v: 12 },
            { k: "guard", v: 0 },
          ].map((x) => (
            <div className="ia-kpi" key={x.k}>
              <div className="ia-meta">{x.k}</div>
              <TickNumber value={x.v} suffix={x.k === "score" ? "" : "%"} style={{ fontSize: "var(--ia-text-28)" }} />
              <ChamberMeter value={x.v / 100} size={48} />
            </div>
          ))}
        </div>
        <div className="ia-scan-overview">
          <IntentBar
            size="hero"
            defaultValue="scan vitalik.eth"
            suggestions={SUGGESTIONS}
            mentions={MENTIONS}
          />
          <div className="ia-protected-surface" style={{ padding: "0.85rem" }}>
            <div className="ia-meta">agent explanation</div>
            <StreamingText
              text="Three hot EOAs still sign with classical ECDSA only. Hybrid Account upgrade closes the quantum window without changing the address the world knows."
              streaming
            />
          </div>
          <Magnetic>
            <Button variant="primary">Propose migrate plan</Button>
          </Magnetic>
          <div className="ia-scan-breakdown">
            <div className="ia-scan-breakdown-head">
              <div className="ia-meta">exposure breakdown</div>
              <span className="ia-meta">per account · chamber meters</span>
            </div>
            <ul className="ia-scan-breakdown-list" aria-label="Exposure by account">
              {[
                { id: "a1", name: "hot-1", address: "0xA11CE0…f301", ecdsa: 0.92, hybrid: 0.08, note: "ECDSA-only EOA" },
                { id: "a2", name: "hot-2", address: "0xB0B…c42", ecdsa: 0.88, hybrid: 0.12, note: "ECDSA-only EOA" },
                { id: "a3", name: "ops", address: "0x0P5…91a", ecdsa: 0.74, hybrid: 0.26, note: "partial hybrid" },
                { id: "a4", name: "treasury", address: "0xTRE…e07", ecdsa: 0.31, hybrid: 0.69, note: "hybrid ready" },
              ].map((row) => (
                <li key={row.id} className="ia-scan-breakdown-row">
                  <div className="ia-scan-breakdown-identity">
                    <span className="ia-scan-breakdown-name">{row.name}</span>
                    <span className="ia-mono ia-scan-breakdown-addr">{row.address}</span>
                    <span className="ia-meta">{row.note}</span>
                  </div>
                  <div className="ia-scan-breakdown-meters">
                    <div className="ia-scan-breakdown-meter">
                      <span className="ia-meta">ECDSA</span>
                      <ChamberMeter value={row.ecdsa} size={36} label={`${row.name} ECDSA`} />
                      <span className="ia-mono">{Math.round(row.ecdsa * 100)}%</span>
                    </div>
                    <div className="ia-scan-breakdown-meter">
                      <span className="ia-meta">hybrid</span>
                      <ChamberMeter value={row.hybrid} size={36} label={`${row.name} hybrid`} />
                      <span className="ia-mono">{Math.round(row.hybrid * 100)}%</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </HubShell>
  );
}

export const HubLanding: StoryObj = { render: () => <LandingScreen /> };
export const AgentRun: StoryObj = { render: () => <AgentRunScreen /> };
export const GuardRegistry: StoryObj = { render: () => <GuardRegistryScreen /> };
export const ScanResult: StoryObj = { render: () => <ScanAgentScreen /> };
