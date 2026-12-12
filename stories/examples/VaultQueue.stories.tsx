import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell, Panel, Table, Button, AddressPill, SignatureBadge, WalletButtonUI,
  ChamberMeter, EmptyState, SkeletonRows, ErrorState, InspectorSection, InspectorRow,
} from "../../src";

const meta: Meta = { title: "Examples/Vault queue", parameters: { layout: "fullscreen" } };
export default meta;

function VaultScreen({ theme }: { theme: "light" | "dark" }) {
  const [row, setRow] = React.useState("1");
  const [state, setState] = React.useState<"data" | "loading" | "empty" | "error">("data");
  const rows = [
    { id: "1", title: "Transfer to ops cold", to: "0xabc…91f2", amount: "2.50 MON", sigs: 1, need: 3 },
    { id: "2", title: "Rotate guardian", to: "0x44e…0aa1", amount: "—", sigs: 2, need: 3 },
    { id: "3", title: "Pay audit retainer", to: "ianthina.eth", amount: "0.80 MON", sigs: 0, need: 3 },
  ];
  const active = rows.find((r) => r.id === row) ?? rows[0];
  return (
    <HubShell current="/vault/queue" theme={theme} walletSlot={<WalletButtonUI connected address="0x1234567890abcdef1234567890abcdef12345678" displayName="vault.eth" balanceLabel="12.4 MON" />}>
      <div className="ia-instrument">
        <div className="ia-instrument-status">
          <Button size="sm" variant="secondary" onClick={() => setState("data")}>Data</Button>
          <Button size="sm" variant="secondary" onClick={() => setState("loading")}>Loading</Button>
          <Button size="sm" variant="secondary" onClick={() => setState("empty")}>Empty</Button>
          <Button size="sm" variant="secondary" onClick={() => setState("error")}>Error</Button>
        </div>
        <div className="ia-instrument-body">
          <div className="ia-instrument-main">
            <div className="ia-instrument-table" style={{ display: "flex", flexDirection: "column" }}>
              <Panel title="Queue" meta="example · n=3" ticks={false} style={{ border: 0, flex: 1 }}>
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
                      { key: "sigs", header: "Sigs", render: (r) => <ChamberMeter value={r.sigs / r.need} variant="linear" />, align: "right" },
                    ]}
                    rows={rows}
                    sortKey="title"
                    sortDir="asc"
                    onSortChange={() => undefined}
                  />
                ) : null}
              </Panel>
              <Panel title="Activity" meta="example · log" ticks={false} style={{ border: 0, borderTop: "1px solid var(--ia-separator)" }}>
                <div className="ia-mono" style={{ fontSize: 12, display: "grid", gap: 6, color: "var(--ia-fg-secondary)" }}>
                  <div>14:02:11  proposal created · Transfer to ops cold</div>
                  <div>14:02:18  signature 1/3 · vault.eth</div>
                  <div>14:05:02  policy check passed · hybrid attest</div>
                </div>
              </Panel>
            </div>
          </div>
          <aside className="ia-inspector-fixed">
            <div className="ia-meta">proposal</div>
            <div style={{ fontWeight: 560 }}>{active.title}</div>
            <ChamberMeter value={active.sigs / active.need} size={88} label="Signatures" />
            <InspectorSection title="Details">
              <InspectorRow label="Amount"><span className="ia-mono">{active.amount}</span></InspectorRow>
              <InspectorRow label="Signatures"><span className="ia-mono">{active.sigs}/{active.need}</span></InspectorRow>
            </InspectorSection>
            <InspectorSection title="Destination">
              <AddressPill address="0xabcdefabcdefabcdefabcdefabcdefabcdef91f2" />
            </InspectorSection>
            <SignatureBadge state="attested" />
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="secondary" style={{ flex: 1 }}>Reject</Button>
              <Button style={{ flex: 1 }}>Sign</Button>
            </div>
          </aside>
        </div>
      </div>
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <VaultScreen theme="dark" /> };
export const Light: StoryObj = { render: () => <VaultScreen theme="light" /> };
