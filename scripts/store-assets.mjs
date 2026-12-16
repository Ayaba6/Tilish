/**
 * Génère les visuels de la fiche Play Store dans store/ :
 *  - store/screenshots/*.png : captures 1080×1920 avec légende (téléphone)
 *  - store/feature-graphic.png : bannière 1024×500
 *  - store/icon-512.png : icône 512×512
 *
 * Prérequis : le serveur de développement doit tourner (npm run dev → http://localhost:5173).
 * Usage : node scripts/store-assets.mjs
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, copyFileSync, rmSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'store');
const RAW = join(OUT, 'raw');
const SHOTS = join(OUT, 'screenshots');
const APP = process.env.APP_URL ?? 'http://localhost:5173/';
const PORT = 9341;

const BROWSERS = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];
const browser = BROWSERS.find((b) => existsSync(b));
if (!browser) throw new Error('Chrome ou Edge introuvable');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fileUrl = (p) => pathToFileURL(p).href;
const font = (w) => fileUrl(join(ROOT, `node_modules/@fontsource/nunito/files/nunito-latin-${w}-normal.woff2`));
const FLAG_FONT = 'https://cdn.jsdelivr.net/npm/country-flag-emoji-polyfill@0.1/dist/TwemojiCountryFlags.woff2';

// ───────────── Les écrans à capturer (code exécuté dans la page du jeu) ─────────────

const PRELUDE = `
  const S = window.__tilish;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const btn = (t) => [...document.querySelectorAll('button')].find((b) => b.textContent.includes(t));
  const key = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const done = Object.fromEntries(['lon-1','lon-2','lon-3','lon-4','lon-boss','ny-1','ny-2','ny-3','ny-boss','syd-1'].map((n) => [n, true]));
  S.getState().endSession();
  await sleep(100);
  S.setState({
    profile: { name: 'Alex', avatar: '👧', dailyGoal: 20, createdAt: Date.now() - 20 * 864e5 },
    completed: done, hearts: 5, heartsUpdatedAt: Date.now(), streak: 12, lastActiveDay: key(0),
    xpTotal: 345, xpByDay: { [key(0)]: 25, [key(1)]: 20, [key(2)]: 35, [key(3)]: 20, [key(4)]: 30, [key(5)]: 15, [key(6)]: 25 },
    lessonsSinceAd: 0, tab: 'path',
  });
  await sleep(300);
  window.scrollTo(0, 0);
  /** Démarre une session en mettant un exercice précis en premier. */
  const startWith = async (start, find) => {
    start(); await sleep(200);
    const sess = S.getState().session;
    const first = sess.exercises.find(find);
    S.getState().endSession(); await sleep(100);
    S.setState({ session: { ...sess, exercises: [first, ...sess.exercises.filter((e) => e !== first)] } });
    await sleep(500);
    return first;
  };
`;

const SCENES = [
  {
    id: '01-voyage',
    title: 'Fais le tour du monde en anglais',
    subtitle: '7 villes, du débutant au niveau B1',
    color: ['#10b981', '#047857'],
    run: `
      S.getState().setTab('path'); await sleep(400);
      const target = [...document.querySelectorAll('div')].find((d) => d.textContent.trim().startsWith('✈️ Vol vers Sydney'));
      target?.scrollIntoView({ block: 'start' }); window.scrollBy(0, 40);
    `,
  },
  {
    id: '02-lecon',
    title: '5 minutes par jour suffisent',
    subtitle: 'Des mini-jeux variés et amusants',
    color: ['#f59e0b', '#b45309'],
    run: `
      const ex = await startWith(() => S.getState().startNode('syd-2'), (e) => e.kind === 'choose');
      btn(ex.word.fr).click(); await sleep(200); btn('Vérifier').click(); await sleep(600);
    `,
  },
  {
    id: '03-parle',
    title: 'Parle, Tilish t’écoute',
    subtitle: 'Ta prononciation vérifiée en direct',
    color: ['#0ea5e9', '#0369a1'],
    run: `
      const Fake = class { start() { setTimeout(() => { this.onresult?.({ results: [[{ transcript: window.__sayText }]] }); this.onend?.(); }, 200); } stop() {} };
      window.SpeechRecognition = Fake; window.webkitSpeechRecognition = Fake;
      const ex = await startWith(() => S.getState().startNode('syd-2'), (e) => e.kind === 'speak');
      window.__sayText = ex.text;
      document.querySelector('button[title="Parler"]').click(); await sleep(700);
      btn('Vérifier').click(); await sleep(600);
    `,
  },
  {
    id: '04-pieges',
    title: 'Déjoue les pièges des francophones',
    subtitle: 'Faux amis et erreurs typiques, expliqués en français',
    color: ['#f97316', '#c2410c'],
    run: `
      // le mode Pièges tire 8 pièges au hasard : on recommence jusqu'à tomber sur « actually »
      for (let i = 0; i < 50; i++) {
        S.getState().startTraps();
        if (S.getState().session.exercises.some((e) => e.trap.id === 'actually')) break;
      }
      const sess = S.getState().session;
      const ex = sess.exercises.find((e) => e.trap.id === 'actually');
      S.getState().endSession(); await sleep(100);
      S.setState({ session: { ...sess, exercises: [ex, ...sess.exercises.filter((e) => e !== ex)] } }); await sleep(500);
      btn(ex.options[ex.answer]).click(); await sleep(200); btn('Vérifier').click(); await sleep(600);
    `,
  },
  {
    id: '05-defi',
    title: 'Discute avec des personnages',
    subtitle: 'Un défi à relever dans chaque ville',
    color: ['#2563eb', '#1e3a8a'],
    run: `
      S.getState().startNode('ny-boss'); await sleep(500);
      btn('C’est parti').click(); await sleep(600);
      const ex = S.getState().session.exercises[0];
      btn(ex.replies[ex.answer]).click(); await sleep(200); btn('Vérifier').click(); await sleep(600);
    `,
  },
  {
    id: '06-guide',
    title: 'Ton guide de survie',
    subtitle: 'Les phrases utiles, même hors connexion',
    color: ['#e11d48', '#9f1239'],
    run: `
      S.getState().setTab('guide'); await sleep(400);
      btn('Restaurant et café').click(); await sleep(400);
      btn('Restaurant et café').scrollIntoView({ block: 'start' }); window.scrollBy(0, -70);
    `,
  },
  {
    id: '07-passeport',
    title: 'Collectionne les tampons',
    subtitle: 'Série de jours, XP et progrès',
    color: ['#7c3aed', '#5b21b6'],
    run: `
      S.getState().setTab('passport'); await sleep(500);
      window.scrollTo(0, 0); await sleep(200);
    `,
  },
];

// ───────────── Pilotage du navigateur (protocole DevTools) ─────────────

async function withBrowser(fn) {
  const profile = mkdtempSync(join(tmpdir(), 'tilish-store-'));
  const proc = spawn(browser, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    '--no-first-run', '--disable-extensions', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank',
  ], { stdio: 'ignore' });
  try {
    for (let i = 0; i < 40; i++) {
      try { await fetch(`http://127.0.0.1:${PORT}/json/version`); break; } catch { await sleep(500); }
    }
    const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let id = 0;
    const pending = {};
    ws.onmessage = (m) => { const d = JSON.parse(m.data); pending[d.id]?.(d); };
    const send = (method, params = {}) => new Promise((r, j) => {
      pending[++id] = (d) => (d.error ? j(new Error(`${method}: ${d.error.message}`)) : r(d.result));
      ws.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression) => {
      const res = await send('Runtime.evaluate', { expression: `(async () => { ${expression} })()`, awaitPromise: true });
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description ?? 'erreur dans la page');
      return res.result.value;
    };
    const shot = async (path) => {
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(path, Buffer.from(data, 'base64'));
      console.log('  ✓', path.replace(ROOT, '.'));
    };
    await send('Page.enable');
    await send('Runtime.enable');
    await fn({ send, evaluate, shot });
    ws.close();
  } finally {
    proc.kill();
    await sleep(500);
    try { rmSync(profile, { recursive: true, force: true }); } catch { /* profil encore verrouillé : tant pis */ }
  }
}

const setViewport = (send, width, height, scale) =>
  send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile: scale > 1 });

async function load(send, evaluate, url) {
  await send('Page.navigate', { url });
  for (let i = 0; i < 60; i++) {
    await sleep(250);
    try { if (await evaluate('return document.readyState === "complete"')) break; } catch { /* page en cours de chargement */ }
  }
  await evaluate('await document.fonts.ready; await new Promise((r) => setTimeout(r, 400));');
}

// ───────────── Mise en page des visuels ─────────────

const css = `
  @font-face { font-family: N; font-weight: 800; src: url('${font(800)}'); }
  @font-face { font-family: N; font-weight: 900; src: url('${font(900)}'); }
  @font-face { font-family: 'Twemoji Country Flags'; unicode-range: U+1F1E6-1F1FF; src: url('${FLAG_FONT}'); }
  * { margin: 0; box-sizing: border-box; }
  body { font-family: 'Twemoji Country Flags', N, sans-serif; overflow: hidden; }
`;

const screenshotHtml = (scene, rawPath) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body { width: 1080px; height: 1920px; background: linear-gradient(160deg, ${scene.color[0]}, ${scene.color[1]}); color: white; position: relative; }
  .txt { position: absolute; top: 120px; left: 80px; right: 80px; text-align: center; }
  h1 { font-size: 76px; font-weight: 900; line-height: 1.08; letter-spacing: -1px; text-shadow: 0 4px 0 rgba(0,0,0,.12); }
  p { margin-top: 26px; font-size: 40px; font-weight: 800; opacity: .92; }
  .phone { position: absolute; left: 50%; top: 450px; transform: translateX(-50%); width: 660px; height: 1377px;
           background: #0f172a; border-radius: 88px; padding: 22px; box-shadow: 0 40px 80px rgba(0,0,0,.35); }
  .phone img { width: 100%; height: 100%; object-fit: cover; object-position: top; border-radius: 68px; display: block; background: white; }
</style></head><body>
  <div class="txt"><h1>${scene.title}</h1><p>${scene.subtitle}</p></div>
  <div class="phone"><img src="${fileUrl(rawPath)}"></div>
</body></html>`;

const featureHtml = () => `<!doctype html><html><head><meta charset="utf-8"><style>${css}
  body { width: 1024px; height: 500px; background: linear-gradient(135deg, #34d399, #059669 55%, #047857); color: white; position: relative; }
  .icon { position: absolute; left: 80px; top: 115px; width: 270px; height: 270px; border-radius: 60px; box-shadow: 0 24px 50px rgba(0,0,0,.25); }
  .txt { position: absolute; left: 400px; top: 110px; right: 50px; }
  h1 { font-size: 120px; font-weight: 900; letter-spacing: -3px; line-height: 1; text-shadow: 0 6px 0 rgba(0,0,0,.12); }
  p { font-size: 40px; font-weight: 800; margin-top: 14px; line-height: 1.15; }
  .flags { margin-top: 26px; font-size: 52px; letter-spacing: 10px; }
  .plane { position: absolute; right: 60px; top: 40px; font-size: 70px; transform: rotate(-12deg); }
</style></head><body>
  <img class="icon" src="${fileUrl(join(ROOT, 'public/icons/icon-512.png'))}">
  <div class="plane">✈️</div>
  <div class="txt"><h1>Tilish</h1><p>Apprends l’anglais<br>en voyageant</p><div class="flags">🇬🇧🇺🇸🇦🇺🇮🇪🇨🇦🇿🇦</div></div>
</body></html>`;

// ───────────── Programme ─────────────

for (const d of [OUT, RAW, SHOTS]) mkdirSync(d, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'tilish-store-html-'));

await withBrowser(async ({ send, evaluate, shot }) => {
  console.log('1/3 Captures du jeu (' + APP + ')');
  await setViewport(send, 390, 844, 2);
  await load(send, evaluate, APP);
  await evaluate('for (let i = 0; i < 40 && !window.__tilish; i++) await new Promise((r) => setTimeout(r, 250)); if (!window.__tilish) throw new Error("Lance d’abord npm run dev");');
  for (const scene of SCENES) {
    await evaluate(PRELUDE + scene.run + '; await new Promise((r) => setTimeout(r, 500));');
    await shot(join(RAW, `${scene.id}.png`));
  }
  await evaluate('window.__tilish.getState().endSession(); window.__tilish.getState().resetAll(); localStorage.clear();');

  console.log('2/3 Visuels légendés 1080×1920');
  await setViewport(send, 1080, 1920, 1);
  for (const scene of SCENES) {
    const html = join(tmp, `${scene.id}.html`);
    writeFileSync(html, screenshotHtml(scene, join(RAW, `${scene.id}.png`)));
    await load(send, evaluate, fileUrl(html));
    await shot(join(SHOTS, `${scene.id}.png`));
  }

  console.log('3/3 Bannière 1024×500');
  await setViewport(send, 1024, 500, 1);
  const html = join(tmp, 'feature.html');
  writeFileSync(html, featureHtml());
  await load(send, evaluate, fileUrl(html));
  await shot(join(OUT, 'feature-graphic.png'));
});

copyFileSync(join(ROOT, 'public/icons/icon-512.png'), join(OUT, 'icon-512.png'));
rmSync(tmp, { recursive: true, force: true });
console.log('Terminé : dossier store/');
