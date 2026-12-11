import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const html = await readFile(resolve(root, 'dist/index.html'), 'utf8');
const js = await readFile(resolve(root, 'dist/app.js'), 'utf8');

test('homepage includes Telangana Cyber Hub page metadata and application styles', () => {
  assert.match(html, /<title>Telangana Cyber Hub/);
  assert.match(html, /name="description"/);
  assert.match(html, /class="mobile-break"/);
  assert.match(html, /property="og:image" content="\/screenshots\/cyber-hub-desktop\.png"/);
  assert.match(html, /href="\/styles\.css"/);
});

test('page links to trusted emergency resources and explains project scope', () => {
  assert.match(html, /href="tel:1930"/);
  assert.match(html, /https:\/\/cybercrime\.gov\.in\//);
  assert.match(html, /independent public awareness initiative|student-built public awareness project/i);
  assert.match(html, /not a live threat feed/i);
});

test('public safety interactions are present in the built application', () => {
  assert.match(js, /linkForm/);
  assert.match(js, /quizOptions/);
  assert.match(js, /updateProgress/);
  assert.match(js, /cannot prove a link is safe/);
});

test('desktop and mobile visual assets are present and valid PNG files', async () => {
  for (const image of ['cyber-hub-desktop.png', 'cyber-hub-mobile.png']) {
    const bytes = await readFile(resolve(root, 'dist', 'screenshots', image));
    assert.deepEqual(bytes.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    assert.ok(bytes.length > 5000, `${image} should contain actual screenshot image data`);
  }
});
