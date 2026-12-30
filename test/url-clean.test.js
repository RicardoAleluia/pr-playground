import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/url-clean.js';

test('url-clean', () => {
  assert.equal(run(['https://a.com/x?id=1&utm_source=mail&fbclid=z']), 'https://a.com/x?id=1');
  assert.equal(run(['https://a.com/?utm_source=x']), 'https://a.com/');
});

test('url-clean rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
