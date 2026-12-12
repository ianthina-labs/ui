import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Window,
  Sidebar,
  SourceList,
  Toolbar,
  ToolbarSpacer,
  Table,
  Button,
  Badge,
  Inspector,
  InspectorSection,
  InspectorRow,
  RiskMeter,
  TxStatus,
  Logo,
  NotificationBanner,
} from "../../src";

const meta: Meta = {
  title: "Examples/Guard approval queue",
  parameters: { layout: "fullscreen" },
};
export default meta;

function GuardApprovalsDemo() {
  const [row, setRow] = React.useState("1");
    const rows = [
      {
        id: "1",
        agent: "research-bot",
        action: "eth_sendTransaction",
        risk: 82,
        status: "needs approval",
      },
      {
        id: "2",
        agent: "bookkeeper",
        action: "signTypedData",
        risk: 34,
        status: "auto-allowed",
      },
      {
        id: "3",
        agent: "ops-agent",
        action: "personal_sign",
        risk: 61,
        status: "needs approval",
      },
    ];
    const active = rows.find((r) => r.id === row)!;
    return (
      <div style={{ padding: 24, background: "var(--ia-bg-sunken)" }}>
        <Window
          title={
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Logo size={18} /> Guard
            </span>
          }
          sidebar={
            <Sidebar>
              <SourceList
                selectedId="approvals"
                items={[
                  { id: "approvals", label: "Approvals", badge: <Badge tone="warning">2</Badge> },
                  { id: "agents", label: "Agents" },
                  { id: "policies", label: "Policies" },
                  { id: "audit", label: "Audit log" },
                ]}
              />
            </Sidebar>
          }
          toolbar={
            <Toolbar>
              <span style={{ fontSize: 13 }}>AI agent wallet guardrails</span>
              <ToolbarSpacer />
              <Button size="sm" variant="secondary">
                Pause all agents
              </Button>
            </Toolbar>
          }
          inspector={
            <Inspector title="Request">
              <InspectorSection title="Agent">
                <InspectorRow label="Name">{active.agent}</InspectorRow>
                <InspectorRow label="Method">{active.action}</InspectorRow>
              </InspectorSection>
              <RiskMeter score={active.risk} label="Policy risk" />
              <TxStatus status="pending" />
              <div style={{ display: "flex", gap: 8 }}>
                <Button variant="destructive" style={{ flex: 1 }}>
                  Deny
                </Button>
                <Button style={{ flex: 1 }}>Allow once</Button>
              </div>
            </Inspector>
          }
        >
          <div style={{ display: "grid", gap: 12 }}>
            <NotificationBanner
              tone="info"
              title="Guard is in progressive rollout"
              description="High-risk tool calls pause for human approval before the wallet signs."
            />
            <Table
              rowKey={(r) => r.id}
              selectedKey={row}
              onRowClick={(r) => setRow(r.id)}
              columns={[
                { key: "agent", header: "Agent", accessor: (r) => r.agent },
                { key: "action", header: "Action", accessor: (r) => r.action },
                {
                  key: "risk",
                  header: "Risk",
                  render: (r) => (
                    <Badge tone={r.risk > 70 ? "danger" : r.risk > 40 ? "warning" : "success"}>
                      {r.risk}
                    </Badge>
                  ),
                },
                { key: "status", header: "Status", accessor: (r) => r.status },
              ]}
              rows={rows}
            />
          </div>
        </Window>
      </div>
  );
}

export const GuardApprovals: StoryObj = {
  render: () => <GuardApprovalsDemo />,
};
