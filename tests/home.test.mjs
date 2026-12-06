import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadPage, DIST, read } from './helpers.mjs';

const home = () => loadPage('/');

test('hero portrait loads first and the title is her name', () => {
  const doc = home();
  const hero = doc.querySelector('[data-hero] img');
  assert.ok(hero, 'hero image');
  assert.equal(hero.getAttribute('fetchpriority'), 'high');
  assert.notEqual(hero.getAttribute('loading'), 'lazy');
  assert.equal(doc.querySelector('h1').text.trim(), 'Andreja Restek');
});

test('"molte forme" has the five facets with the right links', () => {
  const items = home().querySelectorAll('[data-forme] a');
  const hrefs = items.map((a) => a.getAttribute('href'));
  assert.equal(items.length, 5);
  assert.equal(hrefs[0], 'https://aprnews.net/');
  assert.match(items[0].getAttribute('rel') ?? '', /noopener/);
  assert.deepEqual(hrefs.slice(1, 4), ['/galleria/', '/pubblicazioni/', '/chi-e/#mostre']);
  assert.equal(hrefs[4], 'https://ambulanzadalcuoreforte.wordpress.com/');
});

test('TEDx video is not embedded until play is pressed', () => {
  const doc = home();
  // An iframe inside <template> is inert until cloned by the click handler.
  const live = doc.querySelectorAll('iframe').filter((f) => !f.closest('template'));
  assert.equal(live.length, 0);
  const btn = doc.querySelectorAll('button').find((b) => b.getAttribute('aria-label') === 'Guarda il talk');
  assert.ok(btn, 'play button');
  assert.match(doc.toString(), /youtube-nocookie\.com\/embed\/j14e2cqF4D0/);
});

test('home awards show only highlighted items and link to the full list', () => {
  const doc = home();
  const premi = doc.querySelectorAll('[data-premi] li');
  assert.equal(premi.length, 4);
  assert.ok(doc.querySelector('[data-riconoscimenti] a[href="/chi-e/"]'));
});

test('new book block links to the publications page', () => {
  const libro = home().querySelector('[data-libro]');
  assert.match(libro.text, /La solitudine della verità/);
  assert.ok(libro.querySelector('a[href="/pubblicazioni/"]'));
  assert.ok(libro.querySelector('a[href^="https://www.amazon.it/"]'));
});

test('new book block uses the promotional photo of the book', () => {
  const img = home().querySelector('[data-libro] img');
  assert.match(img.getAttribute('src'), /la-solitudine-della-verita-promo/);
  assert.match(img.getAttribute('alt'), /La solitudine della verità/);
});

test('no pushy call to action', () => {
  assert.doesNotMatch(home().querySelector('main').text, /invita/i);
});

test('TEDx poster is self-hosted: no request to YouTube before play', () => {
  const doc = loadPage('/');
  const srcs = doc.querySelectorAll('img').flatMap((i) => [i.getAttribute('src'), i.getAttribute('srcset')]).filter(Boolean);
  assert.deepEqual(srcs.filter((s) => /ytimg|youtube/.test(s)), []);
});

test('home sections follow the new order: book right after "molte forme"', () => {
  const html = home().querySelector('main').toString();
  const marks = ['data-hero', 'data-forme', 'data-libro', 'data-apr', 'data-talk', 'data-citazione', 'data-riconoscimenti', 'data-contatto'];
  const pos = marks.map((m) => html.indexOf(m));
  assert.ok(pos.every((p) => p >= 0), `markers missing: ${marks.filter((_, i) => pos[i] < 0)}`);
  assert.deepEqual([...pos].sort((a, b) => a - b), pos);
});

test('TEDx: no "screen opens" scroll animation any more', () => {
  const css = readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css')).map((f) => read(`_astro/${f}`)).join('');
  assert.doesNotMatch(css + read('index.html'), /keyframes apri\b/);
});

test('TEDx: title and player sit in one block, title first in source', () => {
  const talk = home().querySelector('[data-talk]');
  assert.ok(talk.querySelector('h2') && talk.querySelector('[data-tedx]'));
  assert.ok(talk.toString().indexOf('<h2') < talk.toString().indexOf('data-tedx'), 'title before video (mobile stacks title on top)');
});

test('"molte forme" publications tile uses the promotional photo of the book', () => {
  const tile = home().querySelectorAll('[data-forme] a').find((a) => a.getAttribute('href') === '/pubblicazioni/');
  assert.match(tile.querySelector('img').getAttribute('src'), /la-solitudine-della-verita-promo/);
});

test('TEDx: the dark vignette goes away once the video is playing', () => {
  const css = readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css')).map((f) => read(`_astro/${f}`)).join('') + read('index.html');
  assert.match(css, /\.player[^{}]*:has\(iframe\)[^{}]*::?after\{[^}]*display:none/);
});

test('"mostre" tile frames Andreja on the left of the printer photo', () => {
  const tile = home().querySelectorAll('[data-forme] a').find((a) => a.getAttribute('href') === '/chi-e/#mostre');
  assert.match(tile.querySelector('img').getAttribute('style') ?? '', /object-position:\s*1[0-9]%/);
});

test('"fotografia" tile frames the rider and its title is not a closed count of places', () => {
  const tile = home().querySelectorAll('[data-forme] a').find((a) => a.getAttribute('href') === '/galleria/');
  assert.match(tile.querySelector('img').getAttribute('style') ?? '', /object-position:\s*3[0-9]%/);
  assert.equal(tile.querySelector('h3').text.trim(), 'Sul campo');
});

test('phone awards: short labels and exhibitions in one sentence', () => {
  const doc = loadPage('/');
  const brevi = doc.querySelectorAll('[data-premi] .breve').map((b) => b.text.trim());
  assert.ok(brevi.includes('Premio Vitaliano Brancati'));
  assert.ok(brevi.includes('Exodos') && brevi.includes('Rifugiati'));
  assert.match(doc.querySelector('[data-riconoscimenti] .frase')?.text ?? '', /Palazzo Madama.*Pechino/);
});
