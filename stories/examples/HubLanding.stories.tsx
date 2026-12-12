import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  HubShell, ReadoutStrip, ProductsTable, HowItWorks, Footer,
  StatNumeral, WalletButtonUI, LiveShell, IntentBar, Ticker,
} from "../../src";

const meta: Meta = { title: "Examples/Hub landing", parameters: { layout: "fullscreen" } };
export default meta;

function Landing({ theme }: { theme: "light" | "dark" }) {
  const [path, setPath] = React.useState("/");
  return (
    <HubShell current={path} theme={theme} onNavigate={setPath} walletSlot={<WalletButtonUI />}>
      <div className="ia-landing ia-landing--v4 ia-canvas-grain">
        <div className="ia-landing-ticker">
          <Ticker items={[
            { id: "1", label: "MONAD", value: "block live" },
            { id: "2", label: "AGENT", value: "ready" },
            { id: "3", label: "EXPOSURE", value: "measured" },
          ]} />
        </div>
        <div className="ia-landing-hero">
          <div className="ia-landing-copy">
            <div className="ia-meta">ianthina · agent-native</div>
            <h1>Talk to the shell. Approve the seal.</h1>
            <p>
              Precision tooling for hybrid signatures (ECDSA + ML-DSA-44). Intent becomes a plan;
              the human approves; chambers fill.
            </p>
            <div className="ia-landing-intent">
              <IntentBar size="hero" placeholder="scan vitalik.eth" voiceEnabled
                suggestions={[{ id: "1", label: "scan vitalik.eth" }, { id: "2", label: "migrate my wallets" }]} />
            </div>
            <div>
              <div className="ia-meta">example · exposed ECDSA EOAs (sample)</div>
              <StatNumeral variant="editorial" size="hero">128</StatNumeral>
            </div>
          </div>
          <div className="ia-landing-art">
            <LiveShell size={280} progress={0.7} state="thinking" />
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
