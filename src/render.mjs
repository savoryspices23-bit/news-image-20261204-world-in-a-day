// Renders src/page.html to entry.png (1024x1024) with headless Chrome.
// Usage: node src/build.mjs && node src/render.mjs [path-to-chrome]
import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const chrome = process.argv[2] ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const page = pathToFileURL(fileURLToPath(new URL('./page.html', import.meta.url))).href;
const out = fileURLToPath(new URL('../entry.png', import.meta.url));

execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1024,1024', `--screenshot=${out}`, page,
], { stdio: 'ignore' });
console.log(`wrote entry.png (${statSync(out).size} bytes)`);
