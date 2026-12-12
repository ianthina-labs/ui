import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  AddressPill,
  Badge,
  Button,
  Checkbox,
  Countdown,
  EmptyState,
  HubShell,
  Logo,
  navigation,
  Progress,
  RiskMeter,
  SegmentedControl,
  SignatureBadge,
  Stepper,
  TextField,
  ThemeProvider,
  Toggle,
  WalletButtonUI,
  tokens,
} from "../index";

describe("@ianthina/ui smoke", () => {
  it("exports brand tokens", () => {
    expect(tokens.colors.primary).toBe("#7B4EFF");
    expect(tokens.colors.nearBlack).toBe("#110E1C");
  });

  it("exports hub navigation", () => {
    expect(navigation.length).toBeGreaterThan(3);
    expect(navigation.some((g) => g.id === "vault")).toBe(true);
  });

  it("renders HubShell and WalletButtonUI", () => {
    render(
      <HubShell current="/" theme="dark" walletSlot={<WalletButtonUI />}>
        <div>hub body</div>
      </HubShell>,
    );
    expect(screen.getByText("hub body")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Connect" }).length).toBeGreaterThan(0);
    expect(screen.getAllByLabelText("Product navigation").length).toBeGreaterThan(0);
  });

  it("renders Button and handles click", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ThemeProvider theme="light">
        <Button onClick={onClick}>Continue</Button>
      </ThemeProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders TextField with label", () => {
    render(<TextField label="Account" placeholder="Name" />);
    expect(screen.getByLabelText("Account")).toBeInTheDocument();
  });

  it("renders Logo mark", () => {
    render(<Logo title="Ianthina Labs mark" size={32} />);
    expect(screen.getByRole("img", { name: "Ianthina Labs mark" })).toBeInTheDocument();
  });

  it("renders Toggle and Checkbox", () => {
    render(
      <>
        <Toggle label="Hybrid required" defaultChecked />
        <Checkbox label="Accept" />
      </>,
    );
    expect(screen.getByText("Hybrid required")).toBeInTheDocument();
    expect(screen.getByText("Accept")).toBeInTheDocument();
  });

  it("renders SegmentedControl selection", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SegmentedControl
        value="a"
        onChange={onChange}
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
      />,
    );
    await user.click(screen.getByRole("tab", { name: "B" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("renders web3 badges and meters", () => {
    render(
      <>
        <Badge tone="accent">Monad</Badge>
        <SignatureBadge state="verified" />
        <RiskMeter score={42} />
        <Progress value={50} label="Migration" />
        <AddressPill address="0x1234567890abcdef1234567890abcdef12345678" />
        <EmptyState title="Nothing here" />
        <Stepper
          current={0}
          steps={[{ id: "1", label: "One" }, { id: "2", label: "Two" }]}
        />
        <Countdown deadline={Date.now() + 60_000} label="Unlocks" />
      </>,
    );
    expect(screen.getByText("Hybrid verified")).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "42");
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
    expect(screen.getByText("Migration")).toBeInTheDocument();
  });
});
