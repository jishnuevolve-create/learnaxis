/**
 * Post-build step: inlines the bundled CSS and JS into dist/index.html.
 *
 * Browsers refuse to load external module scripts from file:// pages, so
 * without this the built site is blank when index.html is double-clicked.
 * Inlined, dist/index.html works straight from disk AND on any web host.
 *
 * (A replace() callback's return value is used literally, so "$" sequences
 * inside the bundle are safe.)
 */
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const htmlPath = join(dist, 'index.html');
let html = readFileSync(htmlPath, 'utf8');
const inlined = [];

html = html.replace(/<link rel="stylesheet"[^>]*href="\.?\/?(assets\/[^"]+\.css)"[^>]*>/g, (_, file) => {
  inlined.push(file);
  return `<style>${readFileSync(join(dist, file), 'utf8')}</style>`;
});

html = html.replace(/<script type="module"[^>]*src="\.?\/?(assets\/[^"]+\.js)"[^>]*><\/script>/g, (_, file) => {
  inlined.push(file);
  const js = readFileSync(join(dist, file), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="module">${js}</script>`;
});

writeFileSync(htmlPath, html);
for (const file of inlined) rmSync(join(dist, file));
const assetsDir = join(dist, 'assets');
try {
  if (readdirSync(assetsDir).length === 0) rmSync(assetsDir, { recursive: true });
} catch {
  /* no assets folder */
}

if (inlined.length < 2) {
  console.error('inline-build: expected one CSS and one JS bundle, inlined:', inlined);
  process.exit(1);
}
console.log(`inline-build: inlined ${inlined.join(', ')} into dist/index.html`);
