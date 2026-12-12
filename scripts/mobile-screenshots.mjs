import { spawnSync } from "node:child_process";
import { mkdirSync, existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "docs/screenshots/mobile");
const landingOut = join(root, "docs/screenshots/landing");
const staticDir = join(root, "storybook-static");
mkdirSync(outDir, { recursive: true });
mkdirSync(landingOut, { recursive: true });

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
  await page.addStyleTag({
    content: `.ia-landing-page, .ia-hub { overflow-x: visible !important; }`,
  });
  const report = await page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const inner = window.innerWidth;
    const scrollW = Math.max(doc.scrollWidth, body.scrollWidth);
    return { inner, scrollW, overflow: scrollW > inner + 1 };
  });
  if (report.overflow) {
    console.error(`HORIZONTAL OVERFLOW at ${label}:`, report);
    throw new Error(`Horizontal overflow at ${label}: ${report.scrollW} > ${report.inner}`);
  }
  console.log(`no-horizontal-scroll ok @ ${label}`);
}

/** Unlock 100dvh shell so hub grows to content for full-page screenshots. */
async function unlockHubForFullPage(page) {
  await page.addStyleTag({
    content: `
      .ia-hub--mobile {
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        overflow: visible !important;
      }
      .ia-hub--mobile .ia-hub-layout,
      .ia-hub--mobile .ia-hub-stage,
      .ia-hub--mobile .ia-hub-main,
      .ia-hub--mobile .ia-hub-main-col {
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        overflow: visible !important;
      }
      .ia-hub--mobile .ia-hub-content {
        overflow: visible !important;
        height: auto !important;
        flex: none !important;
        max-height: none !important;
      }
      /* Keep sticky + tabbar at the end of the full-page capture */
      .ia-hub--mobile .ia-sticky-action {
        position: sticky !important;
        bottom: 0 !important;
        left: auto !important;
        right: auto !important;
      }
      .ia-hub--mobile .ia-mobile-tabbar {
        position: sticky !important;
        bottom: 0 !important;
      }
      ::-webkit-scrollbar { width: 0 !important; height: 0 !important; }
    `,
  });
  await page.waitForTimeout(200);
}

const { chromium } = await import("playwright");
const port = 6012;
const server = await serveStatic(staticDir, port);
const browser = await chromium.launch();

// Landing mobile widths
for (const width of [360, 390, 430]) {
  const page = await browser.newPage({
    viewport: { width, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(
    `http://127.0.0.1:${port}/iframe.html?id=playground-landing--composed&viewMode=story`,
    { waitUntil: "networkidle" },
  );
  await page.waitForSelector(".ia-landing-page");
  await page.waitForTimeout(1200);
  await assertNoHorizontalScroll(page, `landing:${width}`);
  await page.close();
}

async function shotLanding(storyId, file, opts = {}) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  });
  await page.emulateMedia({ colorScheme: opts.colorScheme ?? "light" });
  await page.goto(`http://127.0.0.1:${port}/iframe.html?id=${storyId}&viewMode=story`, {
    waitUntil: "networkidle",
  });
  await page.addStyleTag({
    content: `::-webkit-scrollbar { width: 0 !important; height: 0 !important; }`,
  });
  await page.waitForTimeout(opts.wait ?? 2000);
  await page.waitForSelector(".ia-landing-page");
  await assertNoHorizontalScroll(page, file);
  await page.locator(".ia-landing-page").screenshot({ path: join(outDir, file) });
  console.log("shot", file);
  await page.close();
}

async function shotHubFull(storyId, file, { width = 390, wait = 1800 } = {}) {
  const page = await browser.newPage({
    viewport: { width, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(`http://127.0.0.1:${port}/iframe.html?id=${storyId}&viewMode=story`, {
    waitUntil: "networkidle",
  });
  await page.waitForSelector(".ia-hub");
  await page.waitForTimeout(wait);
  await unlockHubForFullPage(page);
  await assertNoHorizontalScroll(page, file);

  // Grow viewport to full hub height so sticky/tabbar paint at the bottom
  const hubH = await page.locator(".ia-hub").evaluate((el) => Math.ceil(el.getBoundingClientRect().height));
  await page.setViewportSize({ width, height: Math.max(844, hubH) });
  await page.waitForTimeout(200);

  await page.locator(".ia-hub").screenshot({ path: join(outDir, file) });
  console.log("shot", file, `(${width}x${Math.max(844, hubH)})`);
  await page.close();
}

await shotLanding("playground-landing--composed", "landing-full.png", {
  colorScheme: "light",
  wait: 3500,
});

// App shell overflow checks + full-page shots at 360 / 390 / 430
for (const width of [360, 390, 430]) {
  const page = await browser.newPage({
    viewport: { width, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(
    `http://127.0.0.1:${port}/iframe.html?id=playground-mobileapp--app-shell&viewMode=story`,
    { waitUntil: "networkidle" },
  );
  await page.waitForSelector(".ia-hub");
  await page.waitForTimeout(1500);
  await assertNoHorizontalScroll(page, `app-shell:${width}`);
  await page.close();
}

await shotHubFull("playground-mobileapp--app-shell", "app-shell-360.png", { width: 360, wait: 1800 });
await shotHubFull("playground-mobileapp--app-shell", "app-shell.png", { width: 390, wait: 1800 });
await shotHubFull("playground-mobileapp--approval-sheet", "approval-sheet.png", {
  width: 390,
  wait: 1800,
});
await shotHubFull("playground-mobileapp--table-cards", "table-cards.png", {
  width: 390,
  wait: 1800,
});

// Updated desktop landing
{
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(
    `http://127.0.0.1:${port}/iframe.html?id=playground-landing--composed&viewMode=story`,
    { waitUntil: "networkidle" },
  );
  await page.addStyleTag({
    content: `::-webkit-scrollbar { width: 0 !important; height: 0 !important; }`,
  });
  await page.waitForTimeout(4500);
  await page.waitForSelector(".ia-landing-page");
  await page.locator(".ia-landing-page").screenshot({
    path: join(landingOut, "landing-desktop.png"),
  });
  console.log("shot landing-desktop.png");
  await page.close();
}

// Also refresh landing-mobile.png at 390
{
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(
    `http://127.0.0.1:${port}/iframe.html?id=playground-landing--composed&viewMode=story`,
    { waitUntil: "networkidle" },
  );
  await page.addStyleTag({
    content: `::-webkit-scrollbar { width: 0 !important; height: 0 !important; }`,
  });
  await page.waitForTimeout(3500);
  await page.locator(".ia-landing-page").screenshot({
    path: join(landingOut, "landing-mobile.png"),
  });
  console.log("shot landing-mobile.png");
  await page.close();
}

await browser.close();
server.close();
console.log("Wrote mobile screenshots to", outDir);
