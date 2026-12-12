import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { axe } from "vitest-axe";
import {
  Button,
  Checkbox,
  HubShell,
  Logo,
  Panel,
  RiskMeter,
  TextField,
  ThemeProvider,
  Toggle,
} from "../../index";

declare module "vitest" {
  interface Assertion<T> {
    toHaveNoViolations(): T;
  }
  interface AsymmetricMatchersContaining {
    toHaveNoViolations(): void;
  }
}

describe("a11y", () => {
  it("Button / fields have no serious violations", async () => {
    const { container } = render(
      <ThemeProvider theme="light">
        <Button>Save</Button>
        <TextField label="Name" />
        <Toggle label="Enabled" />
        <Checkbox label="Agree" />
        <Logo size={32} />
        <RiskMeter score={20} />
      </ThemeProvider>,
    );
    const results = await axe(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });

  it("HubShell has no serious violations", async () => {
    const { container } = render(
      <HubShell current="/vault/queue" theme="dark">
        <Panel title="Queue" meta="n=0">
          <p>Content</p>
        </Panel>
      </HubShell>,
    );
    const results = await axe(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });
});
