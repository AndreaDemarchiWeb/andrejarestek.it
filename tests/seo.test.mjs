import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { parse as toml } from 'smol-toml';
import { allPages, loadPage, fileFor, exists, read } from './helpers.mjs';

const rules = toml(readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8')).redirects ?? [];

/** Where Netlify would send `from`, using exact rules or `/*` splats. */
function target(from) {
  const r = rules.find((r) => r.from === from) ??
    rules.find((r) => r.from.endsWith('/*') && from.startsWith(r.from.slice(0, -1)));
  return r && { to: r.to, status: r.status };
}

const vecchie = {
  '/pages/gallery/': '/galleria/',
  '/pages/fine-art/': '/fine-art/',
  '/pages/articles/': '/chi-e/',
  '/pages/contacts/': '/pubblicazioni/',
};
const luoghi = ['cina', 'covid', 'crimea', 'donne', 'etiopia', 'iraq', 'libano', 'mongolia', 'rifugiati', 'russia', 'sierra-leone', 'syria', 'turchia', 'ucraina'];
const nuovo = { syria: 'siria', covid: 'covid-19' };
for (const l of luoghi) vecchie[`/pages/gallery/sub-gallery/${l}/`] = `/galleria/${nuovo[l] ?? l}/`;

test('old home URL redirects', () => {
  assert.deepEqual(target('/index.html'), { to: '/', status: 301 });
  // dist/index.html exists, so Netlify only redirects it when the rule is forced
  assert.equal(rules.find((r) => r.from === '/index.html').force, true);
});

test('every old page redirects permanently in all its forms', () => {
  for (const [old, to] of Object.entries(vecchie)) {
    for (const form of [old, old.slice(0, -1), old + 'index.html']) {
      assert.deepEqual(target(form), { to, status: 301 }, form);
    }
    assert.ok(existsSync(fileFor(to)), `target ${to} built`);
  }
});

test('sitemap lists every page except 404 and grazie', () => {
  assert.ok(exists('sitemap-index.xml'));
  const xml = read('sitemap-0.xml');
  const urls = [...xml.matchAll(/<loc>https:\/\/andrejarestek\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
  for (const p of allPages()) {
    if (p === '/grazie/' || p === '/404/') assert.ok(!urls.includes(p), `${p} excluded`);
    else assert.ok(urls.includes(p), `${p} listed`);
  }
});

test('404 page exists and links home', () => {
  assert.ok(exists('404.html'));
  const doc = loadPage('/404.html');
  assert.ok(doc.querySelector('main a[href="/"]'));
  assert.ok(doc.querySelector('main a[href="/galleria/"]'));
});

test('every internal link and asset resolves to a built file', () => {
  const missing = [];
  for (const page of [...allPages(), '/404.html']) {
    const doc = loadPage(page);
    const refs = [
      ...doc.querySelectorAll('[href]').map((e) => e.getAttribute('href')),
      ...doc.querySelectorAll('[src]').map((e) => e.getAttribute('src')),
      ...doc.querySelectorAll('[srcset]').flatMap((e) => e.getAttribute('srcset').split(',').map((s) => s.trim().split(/\s+/)[0])),
    ];
    for (const ref of refs) {
      if (!ref || !ref.startsWith('/') || ref.startsWith('//')) continue;
      const path = decodeURI(ref.split(/[?#]/)[0]);
      if (!existsSync(fileFor(path))) missing.push(`${page} → ${ref}`);
    }
  }
  assert.deepEqual(missing, []);
});
