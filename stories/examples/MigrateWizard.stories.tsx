import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Window,
  Stepper,
  Button,
  Checkbox,
  TextField,
  AddressPill,
  SignatureBadge,
  Progress,
  Logo,
  Toolbar,
  ToolbarSpacer,
} from "../../src";

const meta: Meta = {
  title: "Examples/Migrate wizard step",
  parameters: { layout: "fullscreen" },
};
export default meta;

function MigrateWizardDemo() {
  const [checked, setChecked] = React.useState(false);
  return (
      <div style={{ padding: 24, background: "var(--ia-bg-sunken)" }}>
        <Window
          title={
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Logo size={18} /> Migrate
            </span>
          }
          toolbar={
            <Toolbar>
              <span style={{ fontSize: 13, color: "var(--ia-fg-secondary)" }}>
                Move ECDSA accounts onto hybrid Ianthina smart accounts
              </span>
              <ToolbarSpacer />
              <Button size="sm" variant="ghost">
                Save draft
              </Button>
            </Toolbar>
          }
        >
          <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: 20 }}>
            <Stepper
              current={1}
              steps={[
                { id: "detect", label: "Detect", description: "Scan wallets" },
                { id: "review", label: "Review", description: "Confirm set" },
                { id: "migrate", label: "Migrate", description: "Submit txs" },
                { id: "verify", label: "Verify", description: "Attest" },
              ]}
            />
            <div
              style={{
                padding: 20,
                borderRadius: 16,
                background: "var(--ia-bg-elevated)",
                border: "1px solid var(--ia-border)",
                display: "grid",
                gap: 14,
              }}
            >
              <h2 style={{ margin: 0, fontFamily: "var(--ia-font-display)", fontSize: 22 }}>
                Review accounts to migrate
              </h2>
              <p style={{ margin: 0, color: "var(--ia-fg-secondary)", fontSize: 14 }}>
                These EOAs will receive a quantum-safe smart account on Monad. Guardians and
                recovery policy carry forward.
              </p>
              <AddressPill address="0x2222222222222222222222222222222222222222" />
              <AddressPill
                address="0x3333333333333333333333333333333333333333"
                ensName="ops.ianthina.eth"
              />
              <TextField label="New account label" defaultValue="Ops hybrid" />
              <SignatureBadge state="pending" ecdsa mldsa={false} />
              <Progress value={45} label="Batch readiness" />
              <Checkbox
                label="I understand legacy keys remain until Sunset completes"
                checked={checked}
                onCheckedChange={(v) => setChecked(v === true)}
              />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <Button variant="secondary">Back</Button>
                <Button disabled={!checked}>Continue to migrate</Button>
              </div>
            </div>
          </div>
        </Window>
      </div>
  );
}

export const MigrateWizard: StoryObj = {
  render: () => <MigrateWizardDemo />,
};
