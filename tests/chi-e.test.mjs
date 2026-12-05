import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage } from './helpers.mjs';

const page = () => loadPage('/chi-e/');

test('has biography, awards, exhibitions and publications sections', () => {
  const doc = page();
  for (const id of ['biografia', 'premi', 'mostre', 'pubblicazioni']) assert.ok(doc.querySelector(`#${id}`), id);
});

test('lists every award and exhibition', () => {
  const doc = page();
  assert.equal(doc.querySelectorAll('#premi li').length, 5);
  assert.equal(doc.querySelectorAll('#mostre li').length, 13);
});

test('links to APR News and ADCF', () => {
  const hrefs = page().querySelectorAll('main a').map((a) => a.getAttribute('href'));
  assert.ok(hrefs.includes('https://www.aprnews.it/'));
  assert.ok(hrefs.includes('http://www.ambulanzadalcuoreforte.com/'));
});

test('Person structured data', () => {
  const ld = page().querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.text));
  const p = ld.find((d) => d['@type'] === 'Person');
  assert.equal(p?.name, 'Andreja Restek');
  assert.ok(p.sameAs.includes('https://www.instagram.com/andrejarestek/'));
});
