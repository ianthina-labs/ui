import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell,
  Panel,
  Table,
  Button,
  AddressPill,
  SignatureBadge,
  Inspector,
  InspectorSection,
  InspectorRow,
  WalletButtonUI,
  EmptyState,
  SkeletonRows,
  ErrorState,
} from "../../src";

const meta: Meta = {
  title: "Examples/Vault queue",
  parameters: { layout: "fullscreen" },
};
export default meta;

function VaultScreen({ theme }: { theme: "light" | "dark" }) {
  const [row, setRow] = React.useState("1");
  const [state, setState] = React.useState<"data" | "loading" | "empty" | "error">("data");
  const rows = [
    { id: "1", title: "Transfer to ops cold", to: "0xabc…91f2", amount: "2.50 MON", sigs: "1/3" },
    { id: "2", title: "Rotate guardian", to: "0x44e…0aa1", amount: "—", sigs: "2/3" },
    { id: "3", title: "Pay audit retainer", to: "ianthina.eth", amount: "0.80 MON", sigs: "0/3" },
  ];
  const active = rows.find((r) => r.id === row) ?? rows[0];
  return (
    <HubShell current="/vault/queue" theme={theme} walletSlot={<WalletButtonUI connected address="0x1234567890abcdef1234567890abcdef12345678" displayName="vault.eth" balanceLabel="12.4 MON" />}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <Button size="sm" variant="secondary" onClick={() => setState("data")}>Data</Button>
        <Button size="sm" variant="secondary" onClick={() => setState("loading")}>Loading</Button>
        <Button size="sm" variant="secondary" onClick={() => setState("empty")}>Empty</Button>
        <Button size="sm" variant="secondary" onClick={() => setState("error")}>Error</Button>
      </div>
      <div style={{ display: "flex", gap: 0, border: "1px solid var(--ia-border)" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Panel title="Queue" meta="n=3" ticks>
            {state === "loading" ? <SkeletonRows rows={5} /> : null}
            {state === "empty" ? <EmptyState title="No queued transactions" description="Proposals from vault signers appear here." action={<Button size="sm">New proposal</Button>} /> : null}
            {state === "error" ? <ErrorState description="Could not load the queue." onRetry={() => setState("data")} /> : null}
            {state === "data" ? (
              <Table
                rowKey={(r) => r.id}
                selectedKey={row}
                onRowClick={(r) => setRow(r.id)}
                columns={[
                  { key: "title", header: "Proposal", accessor: (r) => r.title, sortable: true },
                  { key: "to", header: "To", accessor: (r) => r.to },
                  { key: "amount", header: "Amount", accessor: (r) => r.amount, align: "right" },
                  { key: "sigs", header: "Sigs", accessor: (r) => r.sigs, align: "right" },
                ]}
                rows={rows}
                sortKey="title"
                sortDir="asc"
                onSortChange={() => undefined}
              />
            ) : null}
          </Panel>
        </div>
        <Inspector title="Proposal">
          <InspectorSection title="Details">
            <InspectorRow label="Title">{active.title}</InspectorRow>
            <InspectorRow label="Amount"><span className="ia-mono">{active.amount}</span></InspectorRow>
            <InspectorRow label="Signatures"><span className="ia-mono">{active.sigs}</span></InspectorRow>
          </InspectorSection>
          <InspectorSection title="Destination">
            <AddressPill address="0xabcdefabcdefabcdefabcdefabcdefabcdef91f2" />
          </InspectorSection>
          <InspectorSection title="Attestation">
            <SignatureBadge state="attested" />
          </InspectorSection>
          <div style={{ display: "flex", gap: 8 }}>
            <Button variant="secondary" style={{ flex: 1 }}>Reject</Button>
            <Button style={{ flex: 1 }}>Sign</Button>
          </div>
        </Inspector>
      </div>
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <VaultScreen theme="dark" /> };
export const Light: StoryObj = { render: () => <VaultScreen theme="light" /> };
