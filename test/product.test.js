import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/product.js';

test('product', () => {
  assert.equal(run(['2', '3', '4']), '24');
});

test('product rejects bad input', () => {
  assert.throws(() => run(['a']));
});
