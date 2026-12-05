// Importazione una tantum: legge le vecchie pagine di galleria e crea
// src/content/gallerie/<slug>/ con le foto e un index.yaml nello stesso ordine.
// Uso: node scripts/importa-gallerie.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, basename } from 'node:path';
import { stringify } from 'yaml';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const OLD = join(ROOT, 'pages/gallery');

const TITOLI = {
  cina: ['cina', 'Cina'], covid: ['covid-19', 'Covid-19'], crimea: ['crimea', 'Crimea'],
  donne: ['donne', 'Donne'], etiopia: ['etiopia', 'Etiopia'], iraq: ['iraq', 'Iraq'],
  libano: ['libano', 'Libano'], mongolia: ['mongolia', 'Mongolia'], rifugiati: ['rifugiati', 'Rifugiati'],
  russia: ['russia', 'Russia'], 'sierra-leone': ['sierra-leone', 'Sierra Leone'], syria: ['siria', 'Siria'],
  turchia: ['turchia', 'Turchia'], ucraina: ['ucraina', 'Ucraina'],
};

const indice = readFileSync(join(OLD, 'index.html'), 'utf8');
const ordine = [...indice.matchAll(/sub-gallery\/([a-z-]+)\//g)].map((m) => m[1]).filter((f, i, a) => a.indexOf(f) === i && TITOLI[f]);

ordine.forEach((folder, i) => {
  const [slug, titolo] = TITOLI[folder];
  const html = readFileSync(join(OLD, 'sub-gallery', folder, 'index.html'), 'utf8');
  const foto = [...html.matchAll(/href="(\/assets\/img\/web\/FOTO\/[^"]+?\.webp)"/g)]
    .map((m) => m[1])
    .filter((p) => !p.includes('-thumb'));
  const dir = join(ROOT, 'src/content/gallerie', slug);
  mkdirSync(dir, { recursive: true });
  for (const p of foto) copyFileSync(join(ROOT, p), join(dir, basename(p)));
  const data = {
    titolo,
    ordine: i + 1,
    copertina: `./${basename(foto[0])}`,
    foto: foto.map((p) => ({ src: `./${basename(p)}` })),
  };
  writeFileSync(join(dir, 'index.yaml'), stringify(data));
  console.log(`${slug}: ${foto.length} foto`);
});
