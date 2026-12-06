import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage } from './helpers.mjs';

const page = () => loadPage('/pubblicazioni/');

test('the new book comes first', () => {
  const first = page().querySelector('[data-pubblicazione]');
  assert.match(first.querySelector('h2').text, /La solitudine della verità/);
});

test('out-of-print books are labelled and have no buy link', () => {
  const items = page().querySelectorAll('[data-pubblicazione][data-fuori-catalogo]');
  assert.ok(items.length >= 4);
  for (const it of items) {
    assert.match(it.text, /Fuori catalogo/);
    assert.equal(it.querySelectorAll('a').filter((a) => /Acquista/.test(a.text)).length, 0);
  }
});

test('the film is listed without an out-of-print label', () => {
  const film = page().querySelectorAll('[data-pubblicazione]').find((el) => el.getAttribute('data-tipo') === 'film');
  assert.ok(film);
  assert.doesNotMatch(film.text, /Fuori catalogo/);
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
