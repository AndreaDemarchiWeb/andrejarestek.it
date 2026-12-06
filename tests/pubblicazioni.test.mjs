import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage } from './helpers.mjs';

const page = () => loadPage('/pubblicazioni/');

test('the new book opens the page as its main heading, with a synopsis', () => {
  const first = page().querySelector('main [data-pubblicazione]');
  assert.match(first.querySelector('h1').text, /La solitudine della verità/);
  assert.equal(page().querySelectorAll('main h1').length, 1);
  assert.ok(first.querySelector('.sinossi').text.trim().length > 60);
});

test('book details sit on one line, without a redundant author field', () => {
  const first = page().querySelector('main [data-pubblicazione]');
  assert.equal(first.querySelector('dl'), null);
  assert.match(first.querySelector('.dettagli').text, /Youcanprint · 2024 · ISBN 9791222712352/);
});

test('earlier publications: said out of print once, no buy links, covers where we have them', () => {
  const sez = page().querySelector('[data-altre]');
  const items = sez.querySelectorAll('[data-pubblicazione]');
  assert.equal(items.length, 5);
  assert.equal((sez.text.match(/fuori catalogo/gi) ?? []).length, 1);
  for (const it of items) assert.equal(it.querySelectorAll('a').filter((a) => /Acquista/.test(a.text)).length, 0);
  const conFoto = items.filter((it) => it.querySelector('img')).map((it) => it.querySelector('h3').text);
  assert.deepEqual(conFoto, ['Siria, dove Dio ha finito le lacrime', 'In Prima Linea – Donne fotoreporter in luoghi di guerra', 'Shamal – soffia su Torino', 'Vite sospese']);
  assert.match(sez.text, /Edizioni Effedì · 2016/);
});

test('the film has its own section with year, award and trailer', () => {
  const f = page().querySelector('[data-film]');
  assert.ok(f);
  assert.match(f.text, /2021/);
  assert.match(f.text, /Miglior documentario/);
  const t = f.querySelector('a[href^="https://cineuropa.org/"]');
  assert.equal(t?.getAttribute('target'), '_blank');
  assert.doesNotMatch(f.text, /Fuori catalogo/);
  assert.equal(page().querySelector('[data-altre] [data-tipo="film"]'), null);
});

test('book structured data for the new book', () => {
  const ld = page().querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.text));
  const book = ld.find((d) => d['@type'] === 'Book');
  assert.equal(book?.name, 'La solitudine della verità');
  assert.equal(book?.author?.name, 'Andreja Restek');
});

test('presentations link to a prefilled contact', () => {
  assert.ok(page().querySelector('a[href="/contatti/?oggetto=Presentazione%20del%20libro"]'));
});

test('the new book links to Amazon in a new tab', () => {
  const buy = page().querySelector('[data-pubblicazione] a[href^="https://www.amazon.it/"]');
  assert.ok(buy);
  assert.match(buy.text, /Acquista su Amazon/);
  assert.equal(buy.getAttribute('target'), '_blank');
  assert.match(buy.getAttribute('rel'), /noopener/);
});

test('no price is shown for the new book', () => {
  assert.doesNotMatch(page().querySelector('[data-pubblicazione]').text, /€/);
});

test('book structured data carries ISBN, year and the Amazon offer', () => {
  const ld = page().querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.text));
  const book = ld.find((d) => d['@type'] === 'Book');
  assert.equal(book?.isbn, '9791222712352');
  assert.equal(book?.datePublished, '2024');
  assert.equal(book?.publisher, 'Youcanprint');
  assert.match(book?.offers?.url ?? '', /^https:\/\/www\.amazon\.it\//);
});

test('featured book shows the promotional photo, not the old cover', () => {
  const img = loadPage('/pubblicazioni/').querySelector('main img');
  assert.match(img.getAttribute('src'), /la-solitudine-della-verita-promo/);
});
