import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/digit-product.js';

test('digit-product', () => {
  assert.equal(run(['234']), '24');
});

test('digit-product rejects bad input', () => {
  assert.throws(() => run(['1.5']));
});
