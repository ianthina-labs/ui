import type { Meta, StoryObj } from "@storybook/react";
import {
  Window,
  Sidebar,
  SourceList,
  Toolbar,
  ToolbarSpacer,
  RiskMeter,
  Table,
  Badge,
  Button,
  NotificationBanner,
  AddressPill,
  Logo,
  ChainBadge,
} from "../../src";

const meta: Meta = {
  title: "Examples/Scan dashboard",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const ScanDashboard: StoryObj = {
  render: () => (
    <div style={{ padding: 24, background: "var(--ia-bg-sunken)" }}>
      <Window
        title={
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Logo size={18} /> Scan
          </span>
        }
        sidebar={
          <Sidebar>
            <SourceList
              selectedId="exposure"
              items={[
                { id: "exposure", label: "Exposure" },
                { id: "audits", label: "Audit API" },
                { id: "watch", label: "Watchlist" },
                { id: "reports", label: "Reports" },
              ]}
            />
          </Sidebar>
        }
        toolbar={
          <Toolbar>
            <strong style={{ fontSize: 13 }}>Portfolio exposure</strong>
            <ToolbarSpacer />
            <ChainBadge />
            <Button size="sm" variant="secondary">
              Export
            </Button>
          </Toolbar>
        }
      >
        <div style={{ display: "grid", gap: 16 }}>
          <NotificationBanner
            tone="warning"
            title="3 accounts still on ECDSA-only paths"
            description="Migrate before the Sunset deadline to keep recovery hybrid-safe."
            action={<Button size="sm">Open Migrate</Button>}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 12,
            }}
          >
            <div style={{ padding: 14, borderRadius: 12, background: "var(--ia-bg-elevated)", border: "1px solid var(--ia-border)" }}>
              <RiskMeter score={72} label="Aggregate quantum exposure" />
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: "var(--ia-bg-elevated)", border: "1px solid var(--ia-border)" }}>
              <RiskMeter score={28} label="Hybrid-ready share" />
            </div>
            <div style={{ padding: 14, borderRadius: 12, background: "var(--ia-bg-elevated)", border: "1px solid var(--ia-border)" }}>
              <RiskMeter score={91} label="Legacy EOAs at risk" />
            </div>
          </div>
          <Table
            rowKey={(r) => r.id}
            columns={[
              {
                key: "account",
                header: "Account",
                render: (r) => <AddressPill address={r.address} ensName={r.name} />,
              },
              {
                key: "score",
                header: "Score",
                render: (r) => <Badge tone={r.score > 70 ? "danger" : r.score > 40 ? "warning" : "success"}>{r.score}</Badge>,
              },
              { key: "scheme", header: "Scheme", accessor: (r) => r.scheme },
              { key: "action", header: "", render: () => <Button size="sm" variant="ghost">Inspect</Button>, align: "right" },
            ]}
            rows={[
              { id: "1", name: "treasury.eth", address: "0x1111111111111111111111111111111111111111", score: 18, scheme: "ECDSA + ML-DSA" },
              { id: "2", name: null, address: "0x2222222222222222222222222222222222222222", score: 76, scheme: "ECDSA" },
              { id: "3", name: "ops.ianthina.eth", address: "0x3333333333333333333333333333333333333333", score: 54, scheme: "ECDSA" },
            ]}
          />
        </div>
      </Window>
    </div>
  ),
};
