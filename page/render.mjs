// Renders page/front.html to entry.png (1024x1024) with headless Edge or Chromium,
// then writes 300px and 512px previews to out/ so the page can be checked at the
// size the judge reads it. Usage: node page/render.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";

const pageDir = dirname(fileURLToPath(import.meta.url));
const repo = resolve(pageDir, "..");
const outDir = join(repo, "out");
mkdirSync(outDir, { recursive: true });

const browsers = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
].filter(Boolean);
const browser = browsers.find((p) => existsSync(p));
if (!browser) throw new Error("no Edge or Chromium found; set BROWSER");

function shot(html, png, size) {
  const started = Date.now() - 1000;
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--default-background-color=00000000",
    `--window-size=${size},${size}`,
    "--virtual-time-budget=4000",
    // A profile of its own, so a browser already open elsewhere cannot swallow the job.
    `--user-data-dir=${join(tmpdir(), "news-20261205-edge")}`,
    `--screenshot=${png}`,
    pathToFileURL(html).href,
  ], { stdio: "ignore" });
  // On Windows the Edge launcher can return before the headless child has written
  // the screenshot: wait until a fresh file is there and its size holds still.
  const t0 = Date.now();
  let last = -1;
  while (Date.now() - t0 < 30000) {
    const ok = existsSync(png) && statSync(png).mtimeMs >= started;
    const size = ok ? statSync(png).size : -1;
    if (ok && size > 0 && size === last) return;
    last = size;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 400);
  }
  throw new Error(`no screenshot written to ${png}`);
}

const front = join(pageDir, "front.html");
const entry = join(repo, "entry.png");
shot(front, entry, 1024);
console.log(`entry.png ${statSync(entry).size} bytes`);

// Small previews: the same PNG shown at 300px and 512px, as a judge might see it.
for (const px of [300, 512]) {
  const viewer = join(outDir, `view-${px}.html`);
  writeFileSync(viewer, `<!doctype html><html><body style="margin:0;background:#fff">` +
    `<img src="${pathToFileURL(entry).href}" style="width:${px}px;height:${px}px;display:block"></body></html>`);
  shot(viewer, join(outDir, `preview-${px}.png`), px);
}
console.log("previews in out/");
