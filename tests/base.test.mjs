import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage, exists, read } from './helpers.mjs';

test('home exists and is Italian', () => {
  assert.equal(loadPage('/').querySelector('html').getAttribute('lang'), 'it');
});

test('public files copied', () => {
  assert.ok(exists('favicon.ico'));
  assert.ok(exists('robots.txt'));
  assert.match(read('robots.txt'), /Sitemap: https:\/\/andrejarestek\.com\/sitemap-index\.xml/);
});
