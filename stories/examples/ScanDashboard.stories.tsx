import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell, Panel, Table, Badge, Button, AddressPill, WalletButtonUI,
  ChamberMeter, Sparkline, StatNumeral, InspectorSection, InspectorRow,
} from "../../src";

const meta: Meta = { title: "Examples/Scan dashboard", parameters: { layout: "fullscreen" } };
export default meta;

const spark = [42, 44, 48, 51, 49, 55, 58, 61, 59, 64, 68, 72];
const rows = [
  { id: "1", name: "treasury.eth", address: "0x1111111111111111111111111111111111111111", score: 18, scheme: "ECDSA+ML-DSA" },
  { id: "2", name: null as string | null, address: "0x2222222222222222222222222222222222222222", score: 76, scheme: "ECDSA" },
  { id: "3", name: "ops.ianthina.eth", address: "0x3333333333333333333333333333333333333333", score: 54, scheme: "ECDSA" },
];

function ScanScreen({ theme }: { theme: "light" | "dark" }) {
  const [row, setRow] = React.useState("2");
  const active = rows.find((r) => r.id === row)!;
  return (
    <HubShell
      current="/scan"
      theme={theme}
      walletSlot={<WalletButtonUI />}
      statusLine={<span className="ia-meta">sunset deadline · example T−14d</span>}
    >
      <div className="ia-instrument">
        <div className="ia-instrument-status">
          <span className="ia-meta">status</span>
          <span>3 accounts still ECDSA-only — migrate before Sunset.</span>
          <div className="ia-topbar-spacer" />
          <Button size="sm">Open Migrate</Button>
        </div>
        <div className="ia-kpi-row">
          {[
            { label: "Exposure index", score: 72, delta: "+4 / 7d", up: true },
            { label: "Hybrid-ready", score: 28, delta: "+2 / 7d", up: false },
            { label: "Legacy EOAs", score: 91, delta: "0 / 7d", up: true },
            { label: "Watched", score: 45, delta: "+1 / 7d", up: false },
          ].map((k) => (
            <div key={k.label} className="ia-kpi">
              <div className="ia-kpi-top">
                <div>
                  <div className="ia-meta">{k.label}</div>
                  <StatNumeral size="lg">{k.score}</StatNumeral>
                  <div className={`ia-kpi-delta ${k.up ? "ia-kpi-delta--up" : "ia-kpi-delta--down"}`}>{k.delta}</div>
                </div>
                <ChamberMeter score={k.score} size={48} />
              </div>
              <Sparkline values={spark} />
            </div>
          ))}
        </div>
        <div className="ia-instrument-body">
          <div className="ia-instrument-main">
            <div className="ia-instrument-chart">
              <Panel title="Exposure over time" meta="example · 30d" ticks={false} style={{ border: 0, borderRadius: 0 }}>
                <div style={{ height: 140, display: "flex", alignItems: "flex-end", gap: 4, paddingTop: 8 }}>
                  {spark.concat(spark).map((v, i) => (
                    <div key={i} style={{ flex: 1, height: `${v}%`, background: "var(--ia-accent)", opacity: 0.35 + (i % 5) * 0.08 }} />
                  ))}
                </div>
              </Panel>
              <Panel title="Scheme mix" meta="example" ticks={false} style={{ border: 0, borderRadius: 0 }}>
                <div style={{ display: "grid", gap: 8, fontSize: 13 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>ECDSA only</span><span className="ia-mono">61%</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Hybrid</span><span className="ia-mono">28%</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>ML-DSA</span><span className="ia-mono">11%</span></div>
                  <ChamberMeter score={61} variant="linear" />
                </div>
              </Panel>
            </div>
            <div className="ia-instrument-table">
              <Panel title="Watchlist" meta="n=3" ticks={false} style={{ border: 0, borderRadius: 0 }}>
                <Table
                  rowKey={(r) => r.id}
                  selectedKey={row}
                  onRowClick={(r) => setRow(r.id)}
                  columns={[
                    { key: "account", header: "Account", render: (r) => <AddressPill address={r.address} ensName={r.name ?? undefined} /> },
                    { key: "score", header: "Score", render: (r) => <Badge tone={r.score > 70 ? "danger" : r.score > 40 ? "warning" : "success"}>{r.score}</Badge> },
                    { key: "scheme", header: "Scheme", accessor: (r) => r.scheme },
                    { key: "prot", header: "Protection", render: (r) => <ChamberMeter score={100 - r.score} variant="linear" /> },
                  ]}
                  rows={rows}
                />
              </Panel>
            </div>
          </div>
          <aside className="ia-inspector-fixed">
            <div className="ia-meta">inspector</div>
            <div style={{ fontWeight: 560 }}>Selected account</div>
            <AddressPill address={active.address} ensName={active.name ?? undefined} />
            <ChamberMeter score={100 - active.score} size={96} label="Protection" />
            <InspectorSection title="Details">
              <InspectorRow label="Score"><span className="ia-mono">{active.score}</span></InspectorRow>
              <InspectorRow label="Scheme"><span className="ia-mono">{active.scheme}</span></InspectorRow>
            </InspectorSection>
            <Button>Migrate account</Button>
          </aside>
        </div>
      </div>
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <ScanScreen theme="dark" /> };
export const Light: StoryObj = { render: () => <ScanScreen theme="light" /> };
