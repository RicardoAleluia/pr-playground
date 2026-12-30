import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tip.js';

test('tip', () => {
  assert.equal(run(['50', '10']), 'tip: 5.00\ntotal: 55.00');
});

test('tip rejects bad input', () => {
  assert.throws(() => run(['50']));
});
