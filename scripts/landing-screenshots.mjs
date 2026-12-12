import { spawnSync } from "node:child_process";
import { mkdirSync, existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "docs/screenshots/landing-directions");
const staticDir = join(root, "storybook-static");
mkdirSync(outDir, { recursive: true });

if (!existsSync(join(staticDir, "index.html"))) {
  const build = spawnSync("pnpm", ["build-storybook"], {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, NODE_OPTIONS: "--max-old-space-size=8192" },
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
  { id: "playground-landing-directions--landing-a", file: "landing-a-swiss-quant", scheme: "light" },
  { id: "playground-landing-directions--landing-b", file: "landing-b-engineering-drawing", scheme: "light" },
  { id: "playground-landing-directions--landing-c", file: "landing-c-instrument-terminal", scheme: "dark" },
];

const { chromium } = await import("playwright");
const port = 6008;
const server = await serveStatic(staticDir, port);
const browser = await chromium.launch();

for (const s of stories) {
  for (const vp of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    const url = `http://127.0.0.1:${port}/iframe.html?id=${s.id}&viewMode=story`;
    const out = `${s.file}-${vp.name}.png`;
    console.log("shot", out);
    await page.emulateMedia({ colorScheme: s.scheme });
    await page.goto(url, { waitUntil: "networkidle" });
    // Allow engineering stroke draw + terminal tool stream to settle
    await page.waitForTimeout(s.id.includes("landing-c") ? 5500 : s.id.includes("landing-b") ? 2800 : 900);
    await page.screenshot({ path: join(outDir, out), fullPage: true });
    await page.close();
  }
}

await browser.close();
server.close();
console.log("Wrote landing direction screenshots to", outDir);
