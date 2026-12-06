// Saturday 5 December 2026 in one image.
// The page is drawn from page/front.html and rendered ahead of time to entry.png
// (see page/render.mjs). At grading time there is no network and no browser, so
// this program only checks the stored PNG against the gate and copies it out.
// Both runs copy the same file, so both write the same bytes.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

const png = readFileSync(join(here, "entry.png"));

const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!signature.every((b, i) => png[i] === b)) {
  throw new Error("entry.png is not a PNG file");
}
// IHDR sits right after the signature: width and height are big-endian u32s.
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over ${MAX_SIDE}px`);
}
if (png.length > MAX_BYTES) {
  throw new Error(`entry.png is ${png.length} bytes, over 1 MiB`);
}
// The file ends with the IEND chunk: 4-byte length (0), "IEND", 4-byte CRC.
const tail = png.subarray(png.length - 8, png.length - 4).toString("latin1");
if (tail !== "IEND") {
  throw new Error("entry.png is truncated (no IEND chunk)");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote ${join(outDir, "entry.png")} (${width}x${height}, ${png.length} bytes)`);
