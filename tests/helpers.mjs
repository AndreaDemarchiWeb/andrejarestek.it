import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

export const DIST = fileURLToPath(new URL('../dist/', import.meta.url));

/** Path of the built file for a site path like '/' or '/galleria/'. */
export function fileFor(path) {
  const clean = path.split(/[?#]/)[0];
  return clean.endsWith('/') ? join(DIST, clean, 'index.html') : join(DIST, clean);
}

/** Parsed HTML of a built page. */
export function loadPage(path) {
  const file = fileFor(path);
  if (!existsSync(file)) throw new Error(`Pagina mancante in dist: ${path}`);
  return parse(readFileSync(file, 'utf8'), { comment: false, blockTextElements: { script: true, style: true } });
}

/** Every built page as a site path ('/', '/galleria/', ...). */
export function allPages(dir = DIST, base = '/') {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...allPages(full, `${base}${name}/`));
    else if (name === 'index.html') out.push(base);
  }
  return out;
}

export const exists = (p) => existsSync(join(DIST, p));
export const read = (p) => readFileSync(join(DIST, p), 'utf8');
