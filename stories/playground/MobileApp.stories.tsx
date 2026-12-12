import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {
  HubShell,
  BottomSheet,
  ListCard,
  PlanCard,
  ActionCard,
  Button,
  Badge,
  Table,
  FacetIcon,
  ToolTrace,
  type ToolStep,
} from "../../src";

const meta: Meta = {
  title: "Playground/MobileApp",
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "mobile1" },
  },
};
export default meta;

type Story = StoryObj;

const TRACE: ToolStep[] = [
  { id: "1", label: "resolve ENS", status: "done", durationMs: 180 },
  { id: "2", label: "scan EOAs", status: "done", durationMs: 940, result: { accounts: 4 } },
  { id: "3", label: "draft migrate plan", status: "done", durationMs: 610, result: { planId: "mig-0x9f" } },
];

const ROWS = [
  { id: "a", name: "ops", path: "0xA1…f2", scheme: "ECDSA", risk: "high" },
  { id: "b", name: "treasury", path: "0xB2…c9", scheme: "hybrid", risk: "low" },
  { id: "c", name: "cold", path: "0xC3…11", scheme: "ECDSA", risk: "med" },
];

function ShellDemo({
  path = "/migrate",
  approvalOpen = false,
  cards = false,
}: {
  path?: string;
  approvalOpen?: boolean;
  cards?: boolean;
}) {
  const [current, setCurrent] = React.useState(path);
  const [open, setOpen] = React.useState(approvalOpen);

  return (
    <HubShell current={current} theme="dark" onNavigate={setCurrent}>
      {/* Demo chrome only — not part of HubShell */}
      <div className="ia-mobile-demo">
        <div className="ia-instrument-status ia-mobile-demo-status">
          <span className="ia-meta">mobile · hub</span>
          <Badge tone="accent">plan ready</Badge>
        </div>

        {cards ? (
          <div className="ia-list-card-stack" aria-label="Accounts as cards">
            {ROWS.map((row) => (
              <ListCard
                key={row.id}
                title={row.name}
                subtitle={row.path}
                meta={row.scheme}
                trailing={<FacetIcon name="chevron" size={14} />}
                onClick={() => undefined}
              >
                risk · {row.risk}
              </ListCard>
            ))}
          </div>
        ) : (
          <Table
            columns={[
              { key: "name", header: "Account", accessor: (r) => r.name },
              { key: "path", header: "Address", accessor: (r) => r.path },
              { key: "scheme", header: "Scheme", accessor: (r) => r.scheme },
              { key: "risk", header: "Risk", accessor: (r) => r.risk },
            ]}
            rows={ROWS}
            rowKey={(r) => r.id}
          />
        )}

        <section className="ia-agent-trace-card" aria-label="Agent trace">
          <header className="ia-agent-trace-card-head">
            <span className="ia-meta">Agent trace</span>
          </header>
          <ToolTrace steps={TRACE} />
        </section>

        <PlanCard
          title="Migrate 3 wallets"
          summary="Hybrid ECDSA + ML-DSA-44 attestation."
          costLabel="~0.12 MON"
          riskLabel="medium"
          onApprove={() => setOpen(true)}
        >
          <ActionCard title="Wallet A · ops" status="ready" description="0xA1…f2" />
          <ActionCard title="Wallet B · treasury" status="pending" description="0xB2…c9" />
        </PlanCard>

        {!open ? (
          <div className="ia-sticky-action">
            <Button variant="primary" onClick={() => setOpen(true)}>
              Approve migrate plan
            </Button>
          </div>
        ) : null}
      </div>

      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        theme="dark"
        title="Approve plan"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Approve & sign
            </Button>
          </>
        }
      >
        <p className="ia-bottom-sheet-copy">
          Seal the hybrid migrate for 3 wallets. Simulate is free — Approve & sign spends gas.
        </p>
        <ActionCard title="Wallet A · ops" status="ready" description="0xA1…f2" />
        <ActionCard title="Wallet B · treasury" status="pending" description="0xB2…c9" />
      </BottomSheet>
    </HubShell>
  );
}

export const AppShell: Story = {
  name: "App shell",
  render: () => <ShellDemo />,
};

export const ApprovalSheet: Story = {
  name: "Approval sheet",
  render: () => <ShellDemo approvalOpen />,
};

export const TableCards: Story = {
  name: "Table to cards",
  render: () => <ShellDemo cards />,
};
