import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  LandingNav,
  LandingHeroQuant,
  LiveRunSection,
  ProductIndex,
  LandingHowItWorks,
  Footer,
} from "../../src";

/**
 * Composed Swiss Quant landing with live agent run inset.
 * Playground route: /landing
 */
const meta: Meta = {
  title: "Playground/Landing",
  parameters: { layout: "fullscreen" },
};
export default meta;

function LandingPage() {
  const [path, setPath] = React.useState("/landing");

  return (
    <div className="ia-landing-page" data-route="/landing" data-path={path}>
      <LandingNav
        onNavigate={setPath}
        onLaunch={() => setPath("/app")}
      />
      <LandingHeroQuant
        onScan={() => setPath("/scan")}
        onLaunch={() => setPath("/app")}
      />
      <div className="ia-landing-below">
        <LiveRunSection
          loop
          onApprove={() => setPath("/migrate")}
        />
        <ProductIndex onNavigate={setPath} />
        <LandingHowItWorks />
      </div>
      <Footer />
    </div>
  );
}

export const Composed: StoryObj = {
  name: "/landing · Swiss Quant + live run",
  render: () => <LandingPage />,
};
