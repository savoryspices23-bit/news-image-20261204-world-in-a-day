// news-image-20261204 entry: copies the pre-rendered infographic (entry.png, built from src/ by headless Chrome)
// to /output/entry.png. Standard library only, no network; the same bytes on every run.
import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(src, join(outDir, 'entry.png'));

// Warn (never fail) when the picture is past the gate's limits: 1 MiB, 1024x1024, PNG.
const png = readFileSync(src);
const isPng = png.subarray(1, 4).toString('latin1') === 'PNG' && png.subarray(12, 16).toString('latin1') === 'IHDR';
const width = isPng ? png.readUInt32BE(16) : 0;
const height = isPng ? png.readUInt32BE(20) : 0;
if (!isPng) console.error('main.ts: entry.png is not a PNG');
else if (png.length > 1048576 || width > 1024 || height > 1024) {
  console.error(`main.ts: entry.png is ${png.length} bytes, ${width}x${height}; the gate allows 1048576 bytes and 1024x1024`);
}
