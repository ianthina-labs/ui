import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

mkdirSync(dist, { recursive: true });

const tokens = readFileSync(join(root, "src/styles/tokens.css"), "utf8");
const components = readFileSync(join(root, "src/styles/components.css"), "utf8");

copyFileSync(join(root, "src/styles/tokens.css"), join(dist, "tokens.css"));
writeFileSync(join(dist, "ianthina-ui.css"), `${tokens}\n${components}\n`);
