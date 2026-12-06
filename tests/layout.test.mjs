import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadPage, allPages, DIST } from './helpers.mjs';

const ORIGIN = 'https://andrejarestek.com';
const NAV = ['/galleria/', '/fine-art/', '/pubblicazioni/', '/chi-e/', '/contatti/'];
const pages = () => allPages().filter((p) => p !== '/404/');

test('every page has unique SEO head tags', () => {
  for (const path of pages()) {
    const doc = loadPage(path);
    assert.equal(doc.querySelectorAll('title').length, 1, `${path}: title`);
    assert.equal(doc.querySelectorAll('meta[name="description"]').length, 1, `${path}: description`);
    assert.equal(doc.querySelector('link[rel="canonical"]')?.getAttribute('href'), ORIGIN + path, `${path}: canonical`);
    assert.ok(doc.querySelector('meta[property="og:title"]'), `${path}: og:title`);
    assert.ok(doc.querySelector('meta[property="og:image"]'), `${path}: og:image`);
  }
});

test('header nav lists the five sections in order and APR News as external', () => {
  for (const path of pages()) {
    const nav = loadPage(path).querySelector('header nav');
    assert.ok(nav, `${path}: header nav`);
    const internal = nav.querySelectorAll('a').map((a) => a.getAttribute('href')).filter((h) => NAV.includes(h));
    assert.deepEqual(internal, NAV, `${path}: nav order`);
    const apr = nav.querySelectorAll('a').find((a) => /APR News/i.test(a.text));
    assert.ok(apr, `${path}: APR News link`);
    assert.equal(apr.getAttribute('target'), '_blank');
    assert.match(apr.getAttribute('rel') ?? '', /noopener/);
  }
});

test('no loader and no third-party CDN scripts or fonts', () => {
  for (const path of pages()) {
    const doc = loadPage(path);
    assert.equal(doc.querySelectorAll('[class*="loader"]').length, 0, `${path}: loader`);
    const ext = [...doc.querySelectorAll('script[src], link[href]')]
      .map((e) => e.getAttribute('src') ?? e.getAttribute('href'))
      .filter((u) => /cdn\.jsdelivr|unpkg\.com|cdnjs|fonts\.googleapis/.test(u));
    assert.deepEqual(ext, [], `${path}: third-party assets`);
  }
});

test('reveal animations never hide content outside reduced-motion-safe blocks', () => {
  const cssDir = join(DIST, '_astro');
  const css = readdirSync(cssDir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(cssDir, f), 'utf8')).join('\n');
  assert.match(css, /\.reveal/, 'reveal utility present');
  // Strip every block guarded by prefers-reduced-motion:no-preference; nothing left may hide .reveal.
  let rest = css;
  const guard = /@media\s*\(prefers-reduced-motion:\s*no-preference\)/g;
  let m;
  while ((m = guard.exec(rest))) {
    let i = rest.indexOf('{', m.index), depth = 0, j = i;
    for (; j < rest.length; j++) { if (rest[j] === '{') depth++; else if (rest[j] === '}' && --depth === 0) break; }
    rest = rest.slice(0, m.index) + rest.slice(j + 1);
    guard.lastIndex = m.index;
  }
  assert.doesNotMatch(rest, /\.reveal[^{]*\{[^}]*opacity:\s*0[;}]/, 'reveal hidden outside guard');
});

test('header listeners are torn down on navigation (no pile-up)', () => {
  const js = loadPage('/').querySelectorAll('script').map((s) => s.text).filter((t) => /data-menu-toggle/.test(t)).join('\n');
  assert.ok(js, 'header script found');
  assert.match(js, /AbortController/);
  assert.match(js, /astro:before-swap/);
});

test('vertical spacing shrinks on phones: no raw vh in paddings or margins', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const { join } = await import('node:path');
  const { DIST } = await import('./helpers.mjs');
  const dir = join(DIST, '_astro');
  const css = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8')).join('');
  assert.match(css, /--vs:\s*1vh/);
  assert.match(css, /--vm:\s*0?\.6/);
  assert.match(css, /(?:max-width:\s*|width\s*<=\s*)700px\)\s*\{\s*:root\s*\{\s*--vs:\s*0?\.55vh/);
  const raw = css.match(/(?:padding|margin)(?:-block|-top|-bottom)?:[^;}]*\d(?:\.\d+)?vh[^;}]*/g) ?? [];
  assert.deepEqual(raw, []);
});
