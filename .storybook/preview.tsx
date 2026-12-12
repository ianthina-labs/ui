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
      defaultTheme: "light",
      attributeName: "data-ianthina-theme",
    }),
    (Story) => (
      <div className="ia-root" style={{ minHeight: "100vh", padding: 16 }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
