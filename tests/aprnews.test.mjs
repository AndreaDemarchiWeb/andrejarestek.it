import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pulisci, ultimiArticoli } from '../src/data/aprnews.ts';
import { loadPage } from './helpers.mjs';

const risposta = {
  posts: [
    { title: 'Cara Ursula,  cara Giorgia &#8211; il popolo ha fame ', URL: 'http://aprnews.net/2026/10/20/cara-ursula/', date: '2026-10-20T10:00:00+01:00' },
    { title: 'L&#8217;Europa &amp; la guerra', URL: 'https://aprnews.net/2026/09/10/europa/', date: '2026-09-10T08:30:00+01:00' },
    { title: 'Terzo', URL: 'http://aprnews.net/c/', date: '2026-08-01T08:30:00+01:00' },
    { title: 'Quarto', URL: 'http://aprnews.net/d/', date: '2026-07-01T08:30:00+01:00' },
  ],
};

test('APR News titles are decoded, trimmed and linked over https', () => {
  const [a, b] = pulisci(risposta, 3);
  assert.equal(a.titolo, 'Cara Ursula, cara Giorgia – il popolo ha fame');
  assert.equal(a.url, 'https://aprnews.net/2026/10/20/cara-ursula/');
  assert.equal(a.data, '2026-10-20');
  assert.equal(b.titolo, 'L’Europa & la guerra');
});

test('only the requested number of articles is kept', () => {
  assert.equal(pulisci(risposta, 3).length, 3);
});

test('a broken or unreachable feed never breaks the build', async () => {
  assert.deepEqual(pulisci({ error: 'unknown_blog' }, 3), []);
  assert.deepEqual(await ultimiArticoli(3, async () => { throw new Error('offline'); }), []);
  assert.deepEqual(await ultimiArticoli(3, async () => new Response('nope', { status: 500 })), []);
});

test('home shows the latest APR News articles and links to the paper', () => {
  const box = loadPage('/').querySelector('[data-apr]');
  assert.ok(box, 'APR News section');
  assert.ok(box.querySelector('a[href="https://aprnews.net/"]'), 'link to all articles');
  const items = box.querySelectorAll('[data-apr-articoli] a');
  assert.ok(items.length <= 3);
  for (const a of items) {
    assert.match(a.getAttribute('href'), /^https:\/\/aprnews\.net\/.+/);
    assert.match(a.getAttribute('rel') ?? '', /noopener/);
    assert.match(a.querySelector('time')?.getAttribute('datetime') ?? '', /^\d{4}-\d{2}-\d{2}$/);
  }
});
