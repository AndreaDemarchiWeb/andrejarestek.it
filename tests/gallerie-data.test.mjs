import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, basename } from 'node:path';
import { parse as parseYaml } from 'yaml';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const CONTENT = join(ROOT, 'src/content/gallerie');
const OLD = join(ROOT, 'pages/gallery/sub-gallery');

export const MAPPA = {
  cina: 'cina', covid: 'covid-19', crimea: 'crimea', donne: 'donne', etiopia: 'etiopia',
  iraq: 'iraq', libano: 'libano', mongolia: 'mongolia', rifugiati: 'rifugiati', russia: 'russia',
  'sierra-leone': 'sierra-leone', syria: 'siria', turchia: 'turchia', ucraina: 'ucraina',
};

const oldPhotos = (folder) => {
  const html = readFileSync(join(OLD, folder, 'index.html'), 'utf8');
  const links = [...html.matchAll(/href="\/assets\/img\/web\/FOTO\/[^"]+?\.webp"/g)].map((m) => basename(m[0].slice(6, -1)));
  return links.filter((f) => !f.includes('-thumb'));
};

test('14 galleries imported', () => {
  const dirs = readdirSync(CONTENT).filter((d) => existsSync(join(CONTENT, d, 'index.yaml')));
  assert.deepEqual(dirs.sort(), Object.values(MAPPA).sort());
});

test('each gallery keeps the photos of the old page, in order, and every file exists', { skip: !existsSync(OLD) }, () => {
  for (const [folder, slug] of Object.entries(MAPPA)) {
    const data = parseYaml(readFileSync(join(CONTENT, slug, 'index.yaml'), 'utf8'));
    const files = data.foto.map((f) => basename(f.src));
    assert.deepEqual(files, oldPhotos(folder), `${slug}: order`);
    for (const f of data.foto) assert.ok(existsSync(join(CONTENT, slug, f.src)), `${slug}: ${f.src}`);
    assert.ok(existsSync(join(CONTENT, slug, data.copertina)), `${slug}: copertina`);
  }
});

test('known counts', () => {
  const count = (slug) => parseYaml(readFileSync(join(CONTENT, slug, 'index.yaml'), 'utf8')).foto.length;
  assert.equal(count('siria'), 23);
  assert.equal(count('turchia'), 3);
});
