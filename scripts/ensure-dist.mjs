/**
 * Git installs run `prepare`. Prefer a committed `dist/` so consumers do not
 * need optional peer types (RainbowKit) to install. Rebuild only when missing.
 */
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const marker = join(root, "dist/index.js");
const css = join(root, "dist/ianthina-ui.css");

if (existsSync(marker) && existsSync(css)) {
  console.log("@ianthina/ui: using committed dist/");
  process.exit(0);
}

console.log("@ianthina/ui: dist/ missing — building…");
const result = spawnSync("pnpm", ["run", "build:force"], {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});
process.exit(result.status ?? 1);
