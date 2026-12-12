/**
 * Capture Storybook example screenshots into docs/screenshots/.
 * Prefers an existing storybook-static/; builds it when missing.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { extname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "docs/screenshots");
const staticDir = join(root, "storybook-static");

mkdirSync(outDir, { recursive: true });

if (!existsSync(join(staticDir, "index.html"))) {
  console.log("Building Storybook…");
  const build = spawnSync("pnpm", ["build-storybook"], {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".map": "application/json",
};

function serveStatic(dir, port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url ?? "/", `http://127.0.0.1:${port}`);
      let path = join(dir, decodeURIComponent(url.pathname));
      if (path.endsWith("/")) path = join(path, "index.html");
      try {
        const st = statSync(path);
        if (st.isDirectory()) path = join(path, "index.html");
        const body = readFileSync(path);
        res.writeHead(200, { "Content-Type": mime[extname(path)] ?? "application/octet-stream" });
        res.end(body);
      } catch {
        res.writeHead(404).end("not found");
      }
    });
    server.listen(port, "127.0.0.1", () => resolve(server));
  });
}

const stories = [
  { id: "examples-hub-landing--dark", file: "hub-landing-dark.png" },
  { id: "examples-hub-landing--light", file: "hub-landing-light.png" },
  { id: "examples-vault-queue--dark", file: "vault-queue-dark.png" },
  { id: "examples-vault-queue--light", file: "vault-queue-light.png" },
  { id: "examples-scan-dashboard--dark", file: "scan-dashboard-dark.png" },
  { id: "examples-scan-dashboard--light", file: "scan-dashboard-light.png" },
  { id: "examples-migrate-wizard--dark", file: "migrate-wizard-dark.png" },
  { id: "examples-migrate-wizard--light", file: "migrate-wizard-light.png" },
  { id: "examples-guard-approvals--dark", file: "guard-approvals-dark.png" },
  { id: "examples-guard-approvals--light", file: "guard-approvals-light.png" },
];

const { chromium } = await import("playwright");
const port = 6007;
const server = await serveStatic(staticDir, port);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const s of stories) {
  const url = `http://127.0.0.1:${port}/iframe.html?id=${s.id}&viewMode=story`;
  console.log("shot", s.file, url);
  const theme = s.id.endsWith("--light") ? "light" : "dark";
  await page.emulateMedia({ colorScheme: theme });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate((t) => {
    document.documentElement.setAttribute("data-ianthina-theme", t);
    document.body.setAttribute("data-ianthina-theme", t);
  }, theme);
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(outDir, s.file), fullPage: true });
}

await browser.close();
server.close();
console.log("Wrote screenshots to", outDir);
