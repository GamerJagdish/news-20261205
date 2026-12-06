// news-image-20261205: Saturday 5 December 2026's world news on one page.
//
// The picture itself is made ahead of time: page/front.html (with page/stories.js)
// is rendered by page/render.mjs to entry.png in the repository. The grader runs this
// with no network and no browser, so all it does is make sure that stored file is a
// complete PNG within the limits, then write those exact bytes to the output folder.
// Two runs therefore always produce the same file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = path.dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LIMIT_BYTES = 1_048_576; // 1 MiB
const LIMIT_SIDE = 1024;

function fail(why: string): never {
  console.error(`entry.png rejected: ${why}`);
  process.exit(1);
}

const image = readFileSync(path.join(repoDir, "entry.png"));

// Magic number, then the IHDR chunk with width and height as big-endian 32-bit ints.
const MAGIC = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
if (!image.subarray(0, 8).equals(MAGIC)) fail("not a PNG");
if (image.toString("latin1", 12, 16) !== "IHDR") fail("first chunk is not IHDR");
const [w, h] = [image.readUInt32BE(16), image.readUInt32BE(20)];
if (w < 1 || h < 1 || w > LIMIT_SIDE || h > LIMIT_SIDE) fail(`${w}x${h} is outside 1..${LIMIT_SIDE} px`);
if (image.length > LIMIT_BYTES) fail(`${image.length} bytes is over 1 MiB`);
// A whole PNG ends with an empty IEND chunk: length 0, type, CRC.
if (image.readUInt32BE(image.length - 12) !== 0 || image.toString("latin1", image.length - 8, image.length - 4) !== "IEND") {
  fail("missing the closing IEND chunk");
}

mkdirSync(outputDir, { recursive: true });
const target = path.join(outputDir, "entry.png");
writeFileSync(target, image);
console.log(`entry.png: ${w}x${h}, ${image.length} bytes -> ${target}`);
