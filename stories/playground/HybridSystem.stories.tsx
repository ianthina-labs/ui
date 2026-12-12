import type { Meta, StoryObj } from "@storybook/react";
import {
  Shell, FacetIcon, ChamberMeter, ChamberLoader, StatNumeral, Panel,
  SHELL_DEVIATION_NOTES, shellGeometry40, shellGeometry60,
} from "../../src";

const meta: Meta = { title: "Playground/Hybrid system", parameters: { layout: "padded" } };
export default meta;

const products = ["account", "scan", "migrate", "vault", "guard", "sunset"] as const;
const utils = ["wallet", "sign", "key", "shield", "alert", "check", "copy", "external", "search", "settings", "chevron", "menu"] as const;

export const Kit: StoryObj = {
  render: () => (
    <div style={{ display: "grid", gap: 24, maxWidth: 960 }}>
      <Panel title="Shell mark" meta="40° / 60° auto">
        <div style={{ display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }}>
          {[64, 40, 28, 20, 16].map((s) => (
            <div key={s} style={{ textAlign: "center" }}>
              <Shell size={s} />
              <div className="ia-meta">{s}px</div>
            </div>
          ))}
          <Shell size={40} variant="mono" style={{ color: "var(--ia-fg)" }} />
          <Shell size={40} variant="outline" style={{ color: "var(--ia-fg)" }} />
        </div>
      </Panel>
      <Panel title="Facet icons" meta="products + utilities">
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
          {products.map((n) => (
            <div key={n} style={{ width: 72, textAlign: "center" }}>
              <FacetIcon name={n} size={32} />
              <div className="ia-meta">{n}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {utils.map((n) => (
            <div key={n} style={{ width: 56, textAlign: "center" }}>
              <FacetIcon name={n} size={20} />
              <div className="ia-meta">{n}</div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Chamber meter / loader" meta="replaces progress bars">
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <ChamberMeter score={72} size={120} />
          <ChamberLoader size={64} />
          <div style={{ width: 200 }}>
            <div className="ia-meta">linear</div>
            <ChamberMeter score={45} variant="linear" />
          </div>
        </div>
      </Panel>
      <Panel title="StatNumeral" meta="editorial is opt-in">
        <div style={{ display: "flex", gap: 32, alignItems: "baseline" }}>
          <div>
            <div className="ia-meta">instrument</div>
            <StatNumeral variant="instrument" size="xl">72</StatNumeral>
          </div>
          <div>
            <div className="ia-meta">editorial</div>
            <StatNumeral variant="editorial" size="hero">128</StatNumeral>
          </div>
        </div>
      </Panel>
      <Panel title="Geometry" meta="deviation vs brand SVG">
        <pre style={{ whiteSpace: "pre-wrap", fontFamily: "var(--ia-font-mono)", fontSize: 12, margin: 0 }}>
          {`40° chambers: ${shellGeometry40().chambers.length}\n60° chambers: ${shellGeometry60().chambers.length}\n\n${SHELL_DEVIATION_NOTES}`}
        </pre>
      </Panel>
    </div>
  ),
};
