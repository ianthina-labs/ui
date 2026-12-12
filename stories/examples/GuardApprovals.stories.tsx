import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell,
  Panel,
  Table,
  Button,
  Badge,
  Inspector,
  InspectorSection,
  InspectorRow,
  RiskMeter,
  TxStatus,
  NotificationBanner,
  WalletButtonUI,
} from "../../src";

const meta: Meta = {
  title: "Examples/Guard approvals",
  parameters: { layout: "fullscreen" },
};
export default meta;

function GuardScreen({ theme }: { theme: "light" | "dark" }) {
  const [row, setRow] = React.useState("1");
  const rows = [
    { id: "1", agent: "research-bot", action: "eth_sendTransaction", risk: 82, status: "needs approval" },
    { id: "2", agent: "bookkeeper", action: "signTypedData", risk: 34, status: "auto-allowed" },
    { id: "3", agent: "ops-agent", action: "personal_sign", risk: 61, status: "needs approval" },
  ];
  const active = rows.find((r) => r.id === row)!;
  return (
    <HubShell current="/guard/approvals" theme={theme} walletSlot={<WalletButtonUI connected address="0xabc" displayName="guard.eth" />}>
      <NotificationBanner
        tone="info"
        title="High-risk tool calls pause for approval"
        description="Guard evaluates Δ policy risk before the wallet signs."
      />
      <div style={{ display: "flex", marginTop: 12, border: "1px solid var(--ia-border)" }}>
        <div style={{ flex: 1 }}>
          <Panel title="Approvals" meta="n=3" ticks={false} style={{ border: 0 }}>
            <Table
              rowKey={(r) => r.id}
              selectedKey={row}
              onRowClick={(r) => setRow(r.id)}
              columns={[
                { key: "agent", header: "Agent", accessor: (r) => r.agent },
                { key: "action", header: "Action", accessor: (r) => r.action },
                { key: "risk", header: "Risk", render: (r) => <Badge tone={r.risk > 70 ? "danger" : r.risk > 40 ? "warning" : "success"}>{r.risk}</Badge> },
                { key: "status", header: "Status", accessor: (r) => r.status },
              ]}
              rows={rows}
            />
          </Panel>
        </div>
        <Inspector title="Request">
          <InspectorSection title="Agent">
            <InspectorRow label="Name">{active.agent}</InspectorRow>
            <InspectorRow label="Method"><span className="ia-mono">{active.action}</span></InspectorRow>
          </InspectorSection>
          <RiskMeter score={active.risk} label="Policy risk" />
          <TxStatus status="pending" />
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="destructive" style={{ flex: 1 }}>Deny</Button>
            <Button style={{ flex: 1 }}>Allow once</Button>
          </div>
        </Inspector>
      </div>
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <GuardScreen theme="dark" /> };
export const Light: StoryObj = { render: () => <GuardScreen theme="light" /> };
