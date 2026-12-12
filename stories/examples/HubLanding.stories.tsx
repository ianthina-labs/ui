import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell, ConstructionSpiral, ReadoutStrip, ProductsTable, HowItWorks, Footer,
  StatNumeral, WalletButtonUI, Shell,
} from "../../src";

const meta: Meta = { title: "Examples/Hub landing", parameters: { layout: "fullscreen" } };
export default meta;

function Landing({ theme }: { theme: "light" | "dark" }) {
  const [path, setPath] = React.useState("/");
  return (
    <HubShell current={path} theme={theme} onNavigate={setPath} walletSlot={<WalletButtonUI />}>
      <div className="ia-landing">
        <div className="ia-landing-hero">
          <div className="ia-landing-copy">
            <div className="ia-meta">ianthina labs</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Shell size={36} />
              <h1>Quantum-safe accounts for Monad</h1>
            </div>
            <p>
              Precision tooling for hybrid signatures (ECDSA + ML-DSA-44). Exposure is measured;
              migration is attested; recovery is timed.
            </p>
            <div>
              <div className="ia-meta">example · exposed ECDSA EOAs (sample)</div>
              <StatNumeral variant="editorial" size="hero">128</StatNumeral>
            </div>
          </div>
          <div className="ia-landing-art">
            <ConstructionSpiral />
          </div>
        </div>
        <ReadoutStrip />
        <div className="ia-landing-section">
          <div className="ia-meta">directory</div>
          <h2>Products</h2>
          <ProductsTable onNavigate={setPath} />
        </div>
        <div className="ia-landing-section">
          <div className="ia-meta">schematic</div>
          <h2>How it works</h2>
          <HowItWorks />
        </div>
        <Footer />
      </div>
    </HubShell>
  );
}

export const Dark: StoryObj = { render: () => <Landing theme="dark" /> };
export const Light: StoryObj = { render: () => <Landing theme="light" /> };
