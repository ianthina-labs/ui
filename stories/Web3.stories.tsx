import type { Meta, StoryObj } from "@storybook/react";
import {
  AddressPill,
  WalletButtonUI,
  ChainBadge,
  TxStatus,
  SignatureBadge,
  RiskMeter,
  Table,
} from "../src";

const meta: Meta = { title: "Components/Web3", tags: ["autodocs"] };
export default meta;

export const Pieces: StoryObj = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 720 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <WalletButtonUI />
        <WalletButtonUI
          connected
          address="0x1234567890abcdef1234567890abcdef12345678"
          displayName="vault.eth"
          balanceLabel="12.4 MON"
        />
        <ChainBadge />
      </div>
      <AddressPill
        address="0x1234567890abcdef1234567890abcdef12345678"
        ensName="ianthina.eth"
        explorerUrl="https://example.com"
      />
      <TxStatus status="confirming" hash="0xabc123def456" />
      <SignatureBadge state="verified" />
      <RiskMeter score={68} />
      <Table
        rowKey={(r) => r.id}
        columns={[
          { key: "to", header: "To", accessor: (r) => r.to },
          { key: "amount", header: "Amount", accessor: (r) => r.amount, align: "right" },
          { key: "status", header: "Status", render: (r) => r.status },
        ]}
        rows={[
          { id: "1", to: "Treasury", amount: "2.5 MON", status: "Queued" },
          { id: "2", to: "Ops", amount: "0.2 MON", status: "Signed 1/3" },
        ]}
        sortKey="to"
        sortDir="asc"
        onSortChange={() => undefined}
      />
    </div>
  ),
};
