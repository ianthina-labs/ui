import type { Meta, StoryObj } from "@storybook/react";
import { Logo } from "../src";

const meta: Meta<typeof Logo> = {
  title: "Brand/Logo",
  component: Logo,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof Logo>;

export const Mark: Story = { args: { variant: "mark", size: 64 } };
export const Small: Story = { args: { variant: "mark", size: 24 } };
export const Wordmark: Story = { args: { variant: "wordmark", size: 40 } };
export const Lockup: Story = { args: { variant: "lockup", size: 40 } };
export const MonoWhite: Story = {
  args: { variant: "mark", appearance: "white", size: 64 },
  decorators: [
    (Story) => (
      <div style={{ padding: 24, background: "#110E1C", borderRadius: 12 }}>
        <Story />
      </div>
    ),
  ],
};
