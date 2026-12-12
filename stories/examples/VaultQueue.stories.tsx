import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Window,
  Sidebar,
  SourceList,
  Toolbar,
  ToolbarGroup,
  ToolbarSpacer,
  Inspector,
  InspectorSection,
  InspectorRow,
  Table,
  Button,
  Badge,
  AddressPill,
  SignatureBadge,
  ChainBadge,
  SegmentedControl,
  Logo,
} from "../../src";

const meta: Meta = {
  title: "Examples/Vault transaction queue",
  parameters: { layout: "fullscreen" },
};
export default meta;

function VaultQueueDemo() {
  const [selected, setSelected] = React.useState("queue");
  const [row, setRow] = React.useState("1");
  const [seg, setSeg] = React.useState("pending");
    const rows = [
      {
        id: "1",
        title: "Transfer to ops cold",
        to: "0xabc…91f2",
        amount: "2.50 MON",
        sigs: "1 / 3",
      },
      {
        id: "2",
        title: "Rotate guardian",
        to: "0x44e…0aa1",
        amount: "—",
        sigs: "2 / 3",
      },
      {
        id: "3",
        title: "Pay audit retainer",
        to: "ianthina.eth",
        amount: "0.80 MON",
        sigs: "0 / 3",
      },
    ];
    const active = rows.find((r) => r.id === row)!;
    return (
      <div style={{ padding: 24, background: "var(--ia-bg-sunken)" }}>
        <Window
          title={
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Logo size={18} /> Vault
            </span>
          }
          sidebar={
            <Sidebar>
              <div style={{ padding: "0 0.4rem 0.6rem" }}>
                <Logo variant="lockup" size={22} />
              </div>
              <SourceList
                selectedId={selected}
                onSelect={setSelected}
                items={[
                  { id: "queue", label: "Queue", badge: <Badge tone="accent">3</Badge> },
                  { id: "signers", label: "Signers" },
                  { id: "policies", label: "Policies" },
                  { id: "activity", label: "Activity" },
                ]}
              />
            </Sidebar>
          }
          toolbar={
            <Toolbar>
              <ToolbarGroup>
                <SegmentedControl
                  size="sm"
                  value={seg}
                  onChange={setSeg}
                  options={[
                    { value: "pending", label: "Pending" },
                    { value: "executed", label: "Executed" },
                  ]}
                />
              </ToolbarGroup>
              <ToolbarSpacer />
              <ChainBadge />
              <Button size="sm">New proposal</Button>
            </Toolbar>
          }
          inspector={
            <Inspector title="Proposal">
              <InspectorSection title="Details">
                <InspectorRow label="Title">{active.title}</InspectorRow>
                <InspectorRow label="Amount">{active.amount}</InspectorRow>
                <InspectorRow label="Signatures">{active.sigs}</InspectorRow>
              </InspectorSection>
              <InspectorSection title="Destination">
                <AddressPill address="0xabcdefabcdefabcdefabcdefabcdefabcdef91f2" />
              </InspectorSection>
              <InspectorSection title="Attestation">
                <SignatureBadge state="attested" />
              </InspectorSection>
              <div style={{ display: "flex", gap: 8 }}>
                <Button variant="secondary" style={{ flex: 1 }}>
                  Reject
                </Button>
                <Button style={{ flex: 1 }}>Sign</Button>
              </div>
            </Inspector>
          }
        >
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
        </Window>
      </div>
  );
}

export const VaultQueue: StoryObj = {
  render: () => <VaultQueueDemo />,
};
