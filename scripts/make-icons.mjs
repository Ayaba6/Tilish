// Génère les icônes de Tilish (SVG) puis les PNG via Edge/Chrome en mode headless.
// Usage : node scripts/make-icons.mjs
import { writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const out = resolve('public');
const icons = join(out, 'icons');
mkdirSync(icons, { recursive: true });

const tile = ({ x, y, w, h, rot, face, edge, text, color, size, dy = 0 }) => `
  <g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <rect x="${x + 6}" y="${y + 22}" width="${w}" height="${h}" rx="30" fill="#000" opacity=".25"/>
    <rect x="${x}" y="${y + 14}" width="${w}" height="${h}" rx="30" fill="${edge}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${face}"/>
    <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="22" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4"/>
    <text x="${x + w / 2}" y="${y + h / 2 + dy}" text-anchor="middle" dominant-baseline="central"
      font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${size}" fill="${color}">${text}</text>
  </g>`;

// content: deux tuiles qui se chevauchent, centrées sur 512x512, réduites par `scale`
const content = (scale) => `
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">
    ${tile({ x: 92, y: 120, w: 190, h: 250, rot: -13, face: 'url(#amber)', edge: '#b45309', text: 'Aa', color: '#78350f', size: 92 })}
    ${tile({ x: 222, y: 130, w: 200, h: 262, rot: 9, face: 'url(#ivory)', edge: '#94a3b8', text: 'T', color: '#312e81', size: 190, dy: 6 })}
  </g>`;

const defs = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#047857"/><stop offset="1" stop-color="#022c22"/>
    </linearGradient>
    <linearGradient id="ivory" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2e8f0"/>
    </linearGradient>
    <linearGradient id="amber" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#f59e0b"/>
    </linearGradient>
  </defs>`;

const svg = (bg, scale) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${defs}${bg}${content(scale)}</svg>`;

// Icône arrondie (favicon, icône standard) et icône pleine (maskable / Apple : l'OS arrondit lui-même)
const rounded = svg('<rect width="512" height="512" rx="112" fill="url(#bg)"/>', 0.95);
const full = svg('<rect width="512" height="512" fill="url(#bg)"/>', 0.72);

writeFileSync(join(out, 'favicon.svg'), rounded);
writeFileSync(join(icons, 'icon.svg'), rounded);

const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find(existsSync);
if (!browser) throw new Error('Edge ou Chrome introuvable pour générer les PNG');

const tmp = join(tmpdir(), 'tilish-icons');
mkdirSync(tmp, { recursive: true });

const render = (svgSrc, size, file, transparent, dir = icons) => {
  const html = join(tmp, `${file}.html`);
  writeFileSync(html, `<!doctype html><html><body style="margin:0;background:${transparent ? 'transparent' : '#022c22'}">
    <img src="data:image/svg+xml;base64,${Buffer.from(svgSrc).toString('base64')}" width="${size}" height="${size}" style="display:block"></body></html>`);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', `--window-size=${size},${size}`,
    '--no-first-run', '--disable-extensions', `--user-data-dir=${join(tmp, 'profile')}`,
    `--screenshot=${join(dir, file)}`, pathToFileURL(html).href,
  ], { stdio: 'ignore', timeout: 60_000 });
  console.log('✓', file);
};

render(rounded, 192, 'icon-192.png', true);
render(rounded, 512, 'icon-512.png', true);
render(full, 512, 'maskable-512.png', false);
render(full, 180, 'apple-touch-icon.png', false);
// Sources pour l'appli Android/iOS (utilisées par « npx capacitor-assets generate »)
const assets = resolve('assets');
mkdirSync(assets, { recursive: true });
const foreground = svg('', 0.62);
const background = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">' + defs + '<rect width="512" height="512" fill="url(#bg)"/></svg>';
const splash = (bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2732 2732"><rect width="2732" height="2732" fill="${bg}"/>
    <g transform="translate(1066 1066) scale(1.17)">${rounded.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">', '').replace('</svg>', '')}</g></svg>`;
render(full, 1024, 'icon-only.png', false, assets);
render(foreground, 1024, 'icon-foreground.png', true, assets);
render(background, 1024, 'icon-background.png', false, assets);
render(splash('#ffffff'), 2732, 'splash.png', false, assets);
render(splash('#022c22'), 2732, 'splash-dark.png', false, assets);

rmSync(tmp, { recursive: true, force: true });
