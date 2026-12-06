import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync, readFileSync } from 'node:fs';
import { loadPage, fileFor } from './helpers.mjs';

const page = () => loadPage('/chi-e/');

test('sections in the approved order', () => {
  const doc = page();
  const order = ['data-apertura', 'data-cifre', 'id="biografia"', 'id="premi"', 'id="mostre"', 'data-campo', 'data-stampa', 'data-contatto'];
  const html = doc.querySelector('main').toString();
  const pos = order.map((k) => html.indexOf(k));
  pos.forEach((p, i) => assert.ok(p >= 0, `manca ${order[i]}`));
  assert.deepEqual([...pos].sort((a, b) => a - b), pos);
});

test('header sits over the opening, like the home', () => {
  assert.ok(page().querySelector('header.site-header.overlay'));
});

test('opening video is light: lazy, muted, with poster, under 8 MB, no CSS filter', () => {
  const v = page().querySelector('[data-apertura] video');
  assert.ok(v, 'video');
  assert.equal(v.getAttribute('preload'), 'none');
  assert.ok(v.hasAttribute('muted') && v.hasAttribute('playsinline') && v.hasAttribute('loop'));
  assert.equal(v.hasAttribute('autoplay'), false);
  assert.ok(v.getAttribute('poster'));
  const src = v.querySelector('source')?.getAttribute('src') ?? v.getAttribute('src');
  assert.equal(src, '/video/chi-e.mp4');
  const file = fileFor(src);
  assert.ok(existsSync(file) && statSync(file).size < 8 * 1024 * 1024);
  const doc = page();
  const css = doc.querySelectorAll('style').map((x) => x.text).join('') +
    doc.querySelectorAll('link[rel="stylesheet"]').map((l) => readFileSync(fileFor(l.getAttribute('href')), 'utf8')).join('');
  assert.ok(css.includes('.schermo'), 'CSS della pagina letto');
  assert.ok(!/video[^{}]*\{[^}]*filter/.test(css), 'filtro CSS sul video');
  assert.ok(page().querySelector('[data-apertura] button[data-audio]'));
});

test('biography does not repeat the counters', () => {
  const bio = page().querySelector('#biografia .bio').text;
  assert.ok(!bio.includes('31.000') && !bio.includes('150 testate'));
});

test('awards: two photos and every award listed by year', () => {
  const doc = page();
  assert.equal(doc.querySelectorAll('#premi figure img').length, 2);
  const righe = doc.querySelectorAll('#premi .albo li');
  assert.equal(righe.length, 7);
  const anni = righe.map((li) => li.querySelector('.anno').text.trim()).filter((a) => /\d/.test(a));
  assert.deepEqual(anni, ['2006', '2014', '2015', '2017']);
});

test('lists every exhibition, books link to publications', () => {
  const doc = page();
  assert.equal(doc.querySelectorAll('#mostre li').length, 13);
  assert.ok(doc.querySelector('#mostre details'));
  assert.ok(doc.querySelector('#pubblicazioni a[href="/pubblicazioni/"]'));
});

test('no more copy-the-bio box', () => {
  const doc = page();
  assert.equal(doc.querySelector('[data-copia]'), null);
  assert.equal(doc.querySelector('[data-bio-breve]'), null);
});

test('press strip: photo and every outlet logo', () => {
  const doc = page();
  assert.ok(doc.querySelector('[data-stampa] figure img'));
  assert.equal(doc.querySelectorAll('[data-stampa] .loghi img').length, 8);
});

test('ends with a discreet contact link', () => {
  assert.ok(page().querySelector('[data-contatto] a[href="/contatti/"]'));
});

test('links to APR News and ADCF', () => {
  const hrefs = page().querySelectorAll('main a').map((a) => a.getAttribute('href'));
  assert.ok(hrefs.includes('https://aprnews.net/'));
  assert.ok(hrefs.includes('https://ambulanzadalcuoreforte.wordpress.com/'));
});

test('Person structured data', () => {
  const ld = page().querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.text));
  const p = ld.find((d) => d['@type'] === 'Person');
  assert.equal(p?.name, 'Andreja Restek');
  assert.ok(p.sameAs.includes('https://www.instagram.com/andrejarestek/'));
});
