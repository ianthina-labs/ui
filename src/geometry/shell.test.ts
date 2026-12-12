import { describe, expect, it } from "vitest";
import { shellGeometry40, shellGeometry60, SHELL_DEVIATION_NOTES } from "./shell";

describe("shell geometry", () => {
  it("builds 11 chambers at 40°", () => {
    const g = shellGeometry40();
    expect(g.stepDeg).toBe(40);
    expect(g.perTurn).toBe(9);
    expect(g.chambers.length).toBe(11);
  });

  it("builds chambers at 60° for small marks", () => {
    const g = shellGeometry60();
    expect(g.stepDeg).toBe(60);
    expect(g.perTurn).toBe(6);
    expect(g.chambers.length).toBeGreaterThan(0);
  });

  it("documents deviation vs brand SVGs", () => {
    expect(SHELL_DEVIATION_NOTES).toMatch(/master/i);
  });
});
