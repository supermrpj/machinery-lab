// =============================================================================
// canonical.test.js — the one address each page of the website is listed under
// =============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalAddress, withCanonical } from '../canonical.mjs';

const SITE = 'https://example.org/';
const SAME = { 'download/LinkLab.html': 'app/' };

test('addresses have no index.html and no .html', () => {
  assert.equal(canonicalAddress('index.html', SITE), 'https://example.org/');
  assert.equal(canonicalAddress('app/index.html', SITE), 'https://example.org/app/');
  assert.equal(canonicalAddress('learn/index.html', SITE), 'https://example.org/learn/');
  assert.equal(canonicalAddress('learn/linklab-1-first-fourbar.html', SITE), 'https://example.org/learn/linklab-1-first-fourbar');
});

test('the downloadable file points at the app it is a copy of', () => {
  assert.equal(canonicalAddress('download/LinkLab.html', SITE, SAME), 'https://example.org/app/');
});

test('the link goes in the head once; a page that has one, or no site address, is left alone', () => {
  const page = '<html><head><title>x</title></head><body></body></html>';
  const out = withCanonical(page, 'app/index.html', SITE);
  assert.match(out, /<link rel="canonical" href="https:\/\/example\.org\/app\/">\n<\/head>/);
  assert.equal(withCanonical(out, 'app/index.html', SITE), out);
  assert.equal(withCanonical(page, 'app/index.html', ''), page);
});
