import { cp, mkdir, readFile, rm, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist');
const required = ['index.html', 'styles.css', 'app.js'];
for (const file of required) {
  const info = await stat(resolve(root, file));
  if (!info.isFile()) throw new Error(`Required project file is missing: ${file}`);
}
const html = await readFile(resolve(root, 'index.html'), 'utf8');
for (const asset of ['/styles.css', '/app.js']) {
  if (!html.includes(asset)) throw new Error(`HTML does not reference required asset ${asset}`);
}
const syntax = spawnSync(process.execPath, ['--check', resolve(root, 'app.js')], { stdio: 'inherit' });
if (syntax.status !== 0) process.exit(syntax.status ?? 1);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of required) await cp(resolve(root, file), resolve(output, file));
console.log(`Build complete: ${required.length} application files copied to dist/.`);
