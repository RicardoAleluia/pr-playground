import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/price-before.js';

test('price-before', () => {
  assert.equal(run(['60', '25']), '80.00');
});

test('price-before rejects bad input', () => {
  assert.throws(() => run(['60', '100']));
});
