import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { axe } from "vitest-axe";
import {
  Button,
  Checkbox,
  Logo,
  RiskMeter,
  TextField,
  ThemeProvider,
  Toggle,
  Window,
  Sidebar,
  SourceList,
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
      // jsdom cannot compute contrast reliably
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });

  it("Window chrome has no serious violations", async () => {
    const { container } = render(
      <ThemeProvider theme="dark">
        <Window
          title="Vault"
          sidebar={
            <Sidebar>
              <SourceList
                selectedId="a"
                items={[
                  { id: "a", label: "Queue" },
                  { id: "b", label: "Signers" },
                ]}
              />
            </Sidebar>
          }
        >
          <p>Content</p>
        </Window>
      </ThemeProvider>,
    );
    const results = await axe(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });
});
