import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/article.js';

test('article', () => {
  assert.equal(run(['apple']), 'an apple');
  assert.equal(run(['hour']), 'an hour');
  assert.equal(run(['unicorn']), 'a unicorn');
  assert.equal(run(['umbrella']), 'an umbrella');
});

test('article rejects bad input', () => {
  assert.throws(() => run([]));
});
