import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage } from './helpers.mjs';

const TITOLI = ['N. 1 – Iraq', 'N. 2 – Etiopia', 'N. 3 – Iraq', 'N. 4 – Siria', 'N. 5 – Libano'];

test('five works, each with a print request prefilled for that work', () => {
  const doc = loadPage('/fine-art/');
  const opere = doc.querySelectorAll('[data-opera]');
  assert.equal(opere.length, 5);
  opere.forEach((op, i) => {
    assert.match(op.text, new RegExp(TITOLI[i].replace('.', '\\.')));
    const link = op.querySelectorAll('a').find((a) => /Richiedi una stampa/.test(a.text));
    assert.ok(link, `${TITOLI[i]}: request link`);
    assert.equal(link.getAttribute('href'), '/contatti/?oggetto=' + encodeURIComponent('Stampa Fine Art – ' + TITOLI[i]));
  });
});

test('materials chosen by Andreja are described', () => {
  const txt = loadPage('/fine-art/').querySelector('main').text;
  assert.match(txt, /Hahnemühle/);
  assert.match(txt, /pigmenti di carbone/);
});

test('works open in the lightbox', () => {
  const doc = loadPage('/fine-art/');
  assert.equal(doc.querySelectorAll('[data-opera] a[data-lightbox]').length, 5);
  assert.ok(doc.querySelector('dialog[data-lightbox-dialog]'));
});
