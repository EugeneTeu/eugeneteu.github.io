// Screenshots every page of the production build, desktop and phone, into .screenshots/.
// Run `bun run build` first. Uses the installed Google Chrome.
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { chromium } from "playwright-core";

const port = 3999;
const base = `http://localhost:${port}`;
const posts = readdirSync(".next/server/app/writings")
  .filter((f) => f.endsWith(".html"))
  .map((f) => `/writings/${f.slice(0, -5)}`);
const sizes = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };

const server = spawn("node_modules/.bin/next", ["start", "-p", String(port)], { stdio: "ignore" });
try {
  for (let i = 0; ; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) break;
    if (i > 50) throw new Error("Server did not start");
    await new Promise((r) => setTimeout(r, 200));
  }
  const browser = await chromium.launch({ channel: "chrome" });
  for (const [size, viewport] of Object.entries(sizes)) {
    const page = await browser.newPage({ viewport, colorScheme: "dark" });
    for (const route of ["/", "/writings", "/fitness", ...posts]) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      await page.waitForTimeout(2500); // let the day counter finish
      const name = route.slice(1).replaceAll("/", "-") || "home";
      await page.screenshot({ path: `.screenshots/${name}-${size}.png`, fullPage: true });
    }
  }
  await browser.close();
} finally {
  server.kill();
}
