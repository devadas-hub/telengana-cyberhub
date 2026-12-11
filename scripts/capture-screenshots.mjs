import { spawn, spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const screenshots = resolve(root, 'screenshots');
await mkdir(screenshots, { recursive: true });
const candidates = [
  process.env.CHROME_PATH,
  process.env.EDGE_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
].filter(Boolean);
let browser;
for (const candidate of candidates) {
  try { await stat(candidate); browser = candidate; break; } catch {}
}
if (!browser) {
  console.error('No Chrome/Edge/Chromium executable found. Install a Chromium browser or set CHROME_PATH.');
  process.exit(1);
}
const executable = process.platform === 'win32' ? browser.replaceAll('/', '\\') : browser;
const port = String(40000 + Math.floor(Math.random() * 20000));
const browserProfile = await mkdtemp(join(tmpdir(), 'telangana-cyber-hub-browser-'));
const server = spawn(process.execPath, [resolve(root, 'scripts/serve.mjs')], {
  cwd: root,
  detached: process.platform !== 'win32',
  stdio: 'ignore',
  env: { ...process.env, PORT: port },
  windowsHide: true,
});
try {
  let ready = false;
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/`);
      if (response.ok) { ready = true; break; }
    } catch {}
    await new Promise((resolvePromise) => setTimeout(resolvePromise, 500));
  }
  if (!ready) throw new Error('Local server failed to become ready.');
  const shots = [
    { name: 'cyber-hub-desktop.png', width: 1440, height: 1200 },
    { name: 'cyber-hub-mobile.png', width: 390, height: 844 },
  ];
  for (const shot of shots) {
    const args = [
      '--headless', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
      '--force-device-scale-factor=1', `--user-data-dir=${browserProfile}`, `--screenshot=${resolve(screenshots, shot.name)}`,
      `--window-size=${shot.width},${shot.height}`, `--force-device-scale-factor=1`,
      `--touch-events=${shot.width < 600 ? 'enabled' : 'disabled'}`,
      `--user-agent=${shot.width < 600 ? 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Mobile Safari/537.36' : 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'}`,
      `http://127.0.0.1:${port}/`,
    ];
    const result = spawnSync(executable, args, { encoding: 'utf8', timeout: 90000, windowsHide: true });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Browser screenshot failed for ${shot.name}: ${result.stderr || result.stdout}`);
    const imagePath = resolve(screenshots, shot.name);
    const info = await stat(imagePath);
    if (info.size < 5000) throw new Error(`Screenshot is unexpectedly small: ${shot.name} (${info.size} bytes).`);
    const png = await readFile(imagePath);
    if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error(`Screenshot is not a PNG: ${shot.name}`);
    console.log(`${shot.name}: ${shot.width}x${shot.height}, ${info.size} bytes`);
  }
} finally {
  if (process.platform === 'win32' && server.pid) {
    spawnSync('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true });
  } else if (server.pid) {
    try { process.kill(-server.pid, 'SIGTERM'); } catch {}
  }
  await rm(browserProfile, { recursive: true, force: true });
}
