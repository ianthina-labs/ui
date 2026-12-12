import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell,
  Panel,
  RiskMeter,
  Table,
  Badge,
  Button,
  NotificationBanner,
  AddressPill,
  WalletButtonUI,
} from "../../src";

const meta: Meta = {
  title: "Examples/Scan dashboard",
  parameters: { layout: "fullscreen" },
};
export default meta;

function ScanScreen({ theme }: { theme: "light" | "dark" }) {
  return (
    <HubShell current="/scan" theme={theme} walletSlot={<WalletButtonUI />}>
      <NotificationBanner
        tone="warning"
        title="3 accounts still ECDSA-only"
        description="Migrate before the Sunset deadline. σ exposure is elevated on legacy EOAs."
        action={<Button size="sm">Open Migrate</Button>}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, marginTop: 12, border: "1px solid var(--ia-border)" }}>
        {[
          { label: "Aggregate exposure", score: 72 },
          { label: "Hybrid-ready share", score: 28 },
          { label: "Legacy EOAs", score: 91 },
        ].map((c) => (
          <Panel key={c.label} title={c.label} meta="score" ticks={false} style={{ borderRadius: 0, border: 0, borderRight: "1px solid var(--ia-border)" }}>
            <RiskMeter score={c.score} label="Σ risk" />
          </Panel>
        ))}
      </div>
      <div style={{ marginTop: 12 }}>
        <Panel title="Watchlist" meta="n=3">
          <Table
            rowKey={(r) => r.id}
            columns={[
              { key: "account", header: "Account", render: (r) => <AddressPill address={r.address} ensName={r.name} /> },
              { key: "score", header: "Score", render: (r) => <Badge tone={r.score > 70 ? "danger" : r.score > 40 ? "warning" : "success"}>{r.score}</Badge> },
              { key: "scheme", header: "Scheme", accessor: (r) => r.scheme },
            ]}
            rows={[
              { id: "1", name: "treasury.eth", address: "0x1111111111111111111111111111111111111111", score: 18, scheme: "ECDSA+ML-DSA" },
              { id: "2", name: null, address: "0x2222222222222222222222222222222222222222", score: 76, scheme: "ECDSA" },
              { id: "3", name: "ops.ianthina.eth", address: "0x3333333333333333333333333333333333333333", score: 54, scheme: "ECDSA" },
            ]}
          />
        </Panel>
      </div>
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <ScanScreen theme="dark" /> };
export const Light: StoryObj = { render: () => <ScanScreen theme="light" /> };
