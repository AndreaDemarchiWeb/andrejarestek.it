import { test } from 'node:test';
import assert from 'node:assert/strict';
import { serveAggiornare, config } from '../netlify/functions/aggiorna-apr.mjs';

const api = { posts: [{ URL: 'http://aprnews.net/2026/12/01/nuovo/' }] };

test('rebuilds when the newest APR News article is not on the site yet', () => {
  assert.equal(serveAggiornare(api, '<a href="https://aprnews.net/2026/11/25/vecchio/">'), true);
});

test('skips the rebuild when the newest article is already shown', () => {
  assert.equal(serveAggiornare(api, '<a href="https://aprnews.net/2026/12/01/nuovo/">'), false);
});

test('never rebuilds on an unreadable API answer', () => {
  assert.equal(serveAggiornare({ error: 'x' }, ''), false);
  assert.equal(serveAggiornare(null, ''), false);
});

test('runs once a day', () => {
  assert.match(config.schedule, /^\d+ \d+ \* \* \*$/);
});
