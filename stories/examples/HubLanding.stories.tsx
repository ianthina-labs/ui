import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell,
  MarketingSection,
  ProductGrid,
  Footer,
  Logo,
  WalletButtonUI,
} from "../../src";

const meta: Meta = {
  title: "Examples/Hub landing",
  parameters: { layout: "fullscreen" },
};
export default meta;

function Landing({ theme }: { theme: "light" | "dark" }) {
  const [path, setPath] = React.useState("/");
  return (
    <HubShell
      current={path}
      theme={theme}
      onNavigate={setPath}
      walletSlot={<WalletButtonUI />}
    >
      <div style={{ borderBottom: "1px solid var(--ia-separator)", padding: "1.5rem 0.85rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <Logo size={28} />
          <div>
            <div className="ia-meta">ianthina labs</div>
            <h1 className="ia-display" style={{ margin: 0, fontSize: "var(--ia-text-32)" }}>
              Quantum-safe accounts for Monad
            </h1>
          </div>
        </div>
        <p style={{ margin: 0, maxWidth: 480, color: "var(--ia-fg-secondary)" }}>
          One hub for accounts, exposure, migration, treasury, and agent guardrails. Δ risk is
          measured; recovery is timed; signatures are hybrid (ECDSA + ML-DSA).
        </p>
      </div>
      <MarketingSection title="Products" meta="directory">
        <ProductGrid onNavigate={setPath} />
      </MarketingSection>
      <Footer />
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <Landing theme="dark" /> };
export const Light: StoryObj = { render: () => <Landing theme="light" /> };
