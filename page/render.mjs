// node page/render.mjs
// Draws page/front.html with a headless Chromium-family browser (Edge on this machine)
// into entry.png at 1024 x 1024, then makes 300 px and 512 px copies in out/ by
// showing the same PNG scaled down, which is roughly how small the judge may see it.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const out = path.join(root, "out");
mkdirSync(out, { recursive: true });

const candidates = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
];
const browser = candidates.find((p) => p && existsSync(p));
if (!browser) {
  console.error("No Edge/Chrome/Chromium found; set BROWSER to one.");
  process.exit(1);
}
// Its own profile, so a browser window that is already open cannot take the job over.
const profile = path.join(tmpdir(), "news-20261205-render");

const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

function capture(pageFile, pngFile, side) {
  const since = Date.now() - 1000;
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars",
    "--force-device-scale-factor=1", // ignore Windows display scaling
    `--window-size=${side},${side}`,
    "--virtual-time-budget=4000",
    `--user-data-dir=${profile}`,
    `--screenshot=${pngFile}`,
    pathToFileURL(pageFile).href,
  ], { stdio: "ignore" });
  // The Windows launcher may exit before its headless child has saved the file:
  // wait for a file newer than this call whose size has stopped changing.
  let previous = -1;
  for (let tries = 0; tries < 75; tries++) {
    const fresh = existsSync(pngFile) && statSync(pngFile).mtimeMs >= since;
    const size = fresh ? statSync(pngFile).size : -1;
    if (size > 0 && size === previous) return size;
    previous = size;
    pause(400);
  }
  throw new Error(`browser wrote no screenshot to ${pngFile}`);
}

const entry = path.join(root, "entry.png");
console.log(`entry.png: ${capture(path.join(here, "front.html"), entry, 1024)} bytes`);

for (const side of [300, 512]) {
  const viewer = path.join(out, `view-${side}.html`);
  writeFileSync(viewer, `<!doctype html><body style="margin:0;background:#fff">` +
    `<img src="${pathToFileURL(entry).href}" width="${side}" height="${side}" style="display:block">`);
  capture(viewer, path.join(out, `preview-${side}.png`), side);
}
console.log("out/preview-300.png and out/preview-512.png written");
