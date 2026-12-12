import { spawnSync } from "node:child_process";
import { mkdirSync, existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "docs/screenshots/landing");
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

async function assertNoHorizontalScroll(page, label) {
  // Temporarily reveal clipped overflow so rect/scroll checks are honest.
  await page.addStyleTag({
    content: `.ia-landing-page { overflow-x: visible !important; }`,
  });
  const report = await page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const root = document.querySelector(".ia-landing-page");
    const inner = window.innerWidth;
    const scrollW = Math.max(doc.scrollWidth, body.scrollWidth, root?.scrollWidth ?? 0);
    const offenders = [];
    const walk = (el) => {
      if (!(el instanceof Element)) return;
      const r = el.getBoundingClientRect();
      if (r.right > inner + 1) {
        offenders.push({
          cls: (el.className?.toString?.() || el.tagName).slice(0, 100),
          right: Math.round(r.right * 10) / 10,
          width: Math.round(r.width * 10) / 10,
        });
      }
      for (const c of el.children) walk(c);
    };
    if (root) walk(root);
    offenders.sort((a, b) => b.right - a.right);
    const edgePad = (() => {
      const btn = document.querySelector(".ia-landing-nav-actions .ia-btn");
      const prim = document.querySelector(".ia-product-index-primitive");
      const badge = document.querySelector(".ia-live-run-head .ia-badge");
      const measure = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return Math.round((inner - r.right) * 10) / 10;
      };
      return { launchBtn: measure(btn), primitive: measure(prim), planBadge: measure(badge) };
    })();
    return {
      inner,
      scrollW,
      overflow: scrollW > inner + 1 || offenders.length > 0,
      edgePad,
      top: offenders.slice(0, 8),
    };
  });
  if (report.overflow) {
    console.error(`HORIZONTAL OVERFLOW at ${label}:`, JSON.stringify(report, null, 2));
    throw new Error(`Horizontal overflow at ${label}: scrollWidth ${report.scrollW} > ${report.inner}`);
  }
  for (const [k, v] of Object.entries(report.edgePad)) {
    if (v != null && v < 12) {
      console.error(`EDGE TOO TIGHT at ${label}: ${k}=${v}px`, report.edgePad);
      throw new Error(`Insufficient right inset at ${label}: ${k}=${v}px (need ≥12)`);
    }
  }
  console.log(
    `no-horizontal-scroll ok @ ${label} (scrollWidth=${report.scrollW}, edgePad=${JSON.stringify(report.edgePad)})`,
  );
}

const storyId = "playground-landing--composed";
const { chromium } = await import("playwright");
const port = 6009;
const server = await serveStatic(staticDir, port);
const browser = await chromium.launch();

const checkViewports = [1440, 1280, 430, 390, 360];
for (const width of checkViewports) {
  const page = await browser.newPage({
    viewport: { width, height: width <= 430 ? 844 : 900 },
    deviceScaleFactor: 1,
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(`http://127.0.0.1:${port}/iframe.html?id=${storyId}&viewMode=story`, {
    waitUntil: "networkidle",
  });
  await page.waitForSelector(".ia-landing-page");
  await page.waitForTimeout(1200);
  await assertNoHorizontalScroll(page, `${width}px`);
  await page.close();
}

for (const vp of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  const page = await browser.newPage({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
  });
  const url = `http://127.0.0.1:${port}/iframe.html?id=${storyId}&viewMode=story`;
  const out = `landing-${vp.name}.png`;
  console.log("shot", out);
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({
    content: `::-webkit-scrollbar { width: 0 !important; height: 0 !important; }`,
  });
  await page.waitForTimeout(vp.name === "desktop" ? 4500 : 3200);
  await assertNoHorizontalScroll(page, `shot:${vp.name}`);
  const root = page.locator(".ia-landing-page");
  await root.waitFor({ state: "visible" });
  await root.screenshot({ path: join(outDir, out) });
  await page.close();
}

await browser.close();
server.close();
console.log("Wrote landing screenshots to", outDir);
