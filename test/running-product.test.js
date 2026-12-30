import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/running-product.js';

test('running-product', () => {
  assert.equal(run(['1', '2', '3', '4']), '1 2 6 24');
});

test('running-product rejects bad input', () => {
  assert.throws(() => run(['a']));
});
