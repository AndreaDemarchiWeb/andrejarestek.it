import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadPage, DIST } from './helpers.mjs';

const ORDER = ['cina', 'covid-19', 'crimea', 'donne', 'etiopia', 'iraq', 'libano', 'rifugiati', 'mongolia', 'russia', 'sierra-leone', 'siria', 'turchia', 'ucraina'];

test('/galleria/ links to every place in order, with cover and photo count', () => {
  const doc = loadPage('/galleria/');
  const cards = doc.querySelectorAll('a[data-luogo]');
  assert.deepEqual(cards.map((a) => a.getAttribute('href')), ORDER.map((s) => `/galleria/${s}/`));
  for (const card of cards) {
    assert.ok(card.querySelector('img'), `${card.getAttribute('href')}: cover`);
    assert.match(card.text, /\d+ foto/);
  }
  assert.match(cards.find((a) => a.getAttribute('href') === '/galleria/siria/').text, /23 foto/);
});

test('/galleria/siria/ shows 23 lightbox photos with place alt text', () => {
  const doc = loadPage('/galleria/siria/');
  const links = doc.querySelectorAll('a[data-lightbox]');
  assert.equal(links.length, 23);
  links.forEach((a, i) => {
    const img = a.querySelector('img');
    assert.equal(img.getAttribute('alt'), 'Fotografia di Andreja Restek, Siria');
    assert.equal(img.getAttribute('loading'), i < 2 ? 'eager' : 'lazy', `photo ${i + 1} loading`);
    assert.match(a.getAttribute('href'), /^\/_astro\/.+\.(webp|avif|jpe?g)$/);
  });
});

test('lightbox is an accessible dialog that shows whole photos', () => {
  const doc = loadPage('/galleria/siria/');
  const dialog = doc.querySelector('dialog[data-lightbox-dialog]');
  assert.ok(dialog, 'dialog');
  const labels = dialog.querySelectorAll('button').map((b) => b.getAttribute('aria-label'));
  for (const l of ['Chiudi', 'Foto precedente', 'Foto successiva']) assert.ok(labels.includes(l), l);
  // Astro inlines small stylesheets in the page; check both inline and external CSS.
  const css = readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(DIST, '_astro', f), 'utf8')).join('')
    + doc.querySelectorAll('style').map((s) => s.text).join('');
  assert.match(css, /object-fit:\s*contain/);
});

test('each place page links to the previous and next place', () => {
  const doc = loadPage('/galleria/cina/');
  const hrefs = doc.querySelectorAll('nav[aria-label="Altri luoghi"] a').map((a) => a.getAttribute('href'));
  assert.deepEqual(hrefs, ['/galleria/ucraina/', '/galleria/covid-19/']);
});

test('gallery intro does not present a closed count of places or photos', () => {
  const lead = loadPage('/galleria/').querySelector('.lead').text;
  assert.doesNotMatch(lead, /\d/);
  assert.match(lead, /selezione/);
});
