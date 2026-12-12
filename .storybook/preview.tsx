import React from "react";
import type { Preview } from "@storybook/react";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import "../src/styles/tokens.css";
import "../src/styles/components.css";

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    layout: "padded",
    backgrounds: { disable: true },
  },
  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: "light",
        dark: "dark",
      },
      defaultTheme: "dark",
      attributeName: "data-ianthina-theme",
    }),
    (Story) => (
      <div className="ia-root" style={{ minHeight: "100vh", background: "var(--ia-bg)", color: "var(--ia-fg)" }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
