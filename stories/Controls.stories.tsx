import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  TextField,
  Select,
  Toggle,
  Checkbox,
  Slider,
  SegmentedControl,
  AmountInput,
} from "../src";

function ControlsDemo() {
  const [seg, setSeg] = React.useState("queue");
  const [value, setValue] = React.useState([42]);
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
      <TextField label="Label" placeholder="Account name" hint="Shown in Vault" />
      <Select
        label="Network"
        options={[
          { value: "monad", label: "Monad" },
          { value: "testnet", label: "Monad Testnet" },
        ]}
        defaultValue="monad"
      />
      <Toggle label="Require hybrid signatures" defaultChecked />
      <Checkbox label="I understand this action is irreversible" />
      <Slider label="Confirmations" min={1} max={64} value={value} onValueChange={setValue} />
      <SegmentedControl
        value={seg}
        onChange={setSeg}
        options={[
          { value: "queue", label: "Queue" },
          { value: "history", label: "History" },
          { value: "settings", label: "Settings" },
        ]}
      />
      <AmountInput label="Amount" balance="12.4 MON" onMax={() => undefined} />
    </div>
  );
}

const meta: Meta = {
  title: "Components/Controls",
  tags: ["autodocs"],
};
export default meta;

export const All: StoryObj = {
  render: () => <ControlsDemo />,
};
