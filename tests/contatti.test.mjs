import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage } from './helpers.mjs';

const page = () => loadPage('/contatti/');

test('form posts to formsubmit with the right fields', () => {
  const form = page().querySelector('main form');
  assert.equal(form.getAttribute('action'), 'https://formsubmit.co/andrejarestek@yahoo.it');
  assert.equal(form.getAttribute('method'), 'POST');
  const field = (n) => form.querySelector(`[name="${n}"]`);
  assert.equal(field('email').getAttribute('type'), 'email');
  assert.equal(field('messaggio').tagName, 'TEXTAREA');
  for (const n of ['nome', 'email', 'messaggio']) assert.ok(field(n).hasAttribute('required'), n);
  assert.ok(!field('oggetto').hasAttribute('required'));
  for (const n of ['nome', 'email', 'oggetto', 'messaggio']) {
    const id = field(n).getAttribute('id');
    assert.ok(id && form.querySelector(`label[for="${id}"]`), `label for ${n}`);
  }
  assert.ok(field('_honey'));
  assert.equal(field('_next').getAttribute('value'), 'https://andrejarestek.com/grazie/');
  assert.ok(field('_subject'));
  assert.ok(form.querySelector('a[href="/privacy/"]'));
});

test('subject prefill uses value, never innerHTML', () => {
  const js = page().querySelectorAll('script').map((s) => s.text).join('\n');
  assert.match(js, /URLSearchParams/);
  assert.match(js, /get\(['"`]oggetto['"`]\)/);
  assert.match(js, /\.value\s*=/);
  assert.doesNotMatch(js, /innerHTML/);
});

test('privacy and thank-you pages exist', () => {
  const p = loadPage('/privacy/');
  assert.match(p.querySelector('h1').text, /Informativa sulla privacy/);
  assert.match(p.text, /formsubmit\.co/);
  assert.match(p.text, /YouTube/);
  assert.ok(loadPage('/grazie/').querySelector('h1'));
});

test('privacy notice names a controller, no placeholder left', () => {
  const p = loadPage('/privacy/');
  assert.equal(p.querySelectorAll('mark').length, 0);
  assert.doesNotMatch(p.text, /da confermare/i);
  assert.match(p.text, /Titolare del trattamento[\s\S]*Andreja Restek/);
});
