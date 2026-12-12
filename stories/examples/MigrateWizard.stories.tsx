import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell, Panel, Stepper, Button, Checkbox, TextField, AddressPill, SignatureBadge,
  ChamberMeter, WalletButtonUI,
} from "../../src";

const meta: Meta = { title: "Examples/Migrate wizard", parameters: { layout: "fullscreen" } };
export default meta;

function MigrateScreen({ theme }: { theme: "light" | "dark" }) {
  const [checked, setChecked] = React.useState(false);
  return (
    <HubShell current="/migrate" theme={theme} walletSlot={<WalletButtonUI />}>
      <div className="ia-landing-section">
        <Stepper
          current={1}
          steps={[
            { id: "detect", label: "Detect", description: "Scan wallets" },
            { id: "review", label: "Review", description: "Confirm set" },
            { id: "migrate", label: "Migrate", description: "Submit txs" },
            { id: "verify", label: "Verify", description: "Attest" },
          ]}
        />
        <div style={{ marginTop: 16, maxWidth: 640 }}>
          <Panel title="Review accounts" meta="step 2/4">
            <p style={{ marginTop: 0, color: "var(--ia-fg-secondary)", fontSize: 13 }}>
              EOAs below receive a hybrid smart account. Guardians and recovery policy carry forward.
            </p>
            <div style={{ display: "grid", gap: 8 }}>
              <AddressPill address="0x2222222222222222222222222222222222222222" />
              <AddressPill address="0x3333333333333333333333333333333333333333" ensName="ops.ianthina.eth" />
              <TextField label="Label" defaultValue="Ops hybrid" />
              <SignatureBadge state="pending" ecdsa mldsa={false} />
              <div>
                <div className="ia-meta">Batch readiness</div>
                <ChamberMeter score={45} variant="linear" />
              </div>
              <Checkbox label="Legacy keys remain until Sunset completes" checked={checked} onCheckedChange={(v) => setChecked(v === true)} />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Button variant="secondary">Back</Button>
                <Button disabled={!checked}>Continue</Button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <MigrateScreen theme="dark" /> };
export const Light: StoryObj = { render: () => <MigrateScreen theme="light" /> };
