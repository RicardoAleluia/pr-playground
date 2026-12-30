import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cartesian.js';

test('cartesian', () => {
  assert.equal(run(['s,m', 'red,blue']), 's-red s-blue m-red m-blue');
});

test('cartesian rejects bad input', () => {
  assert.throws(() => run(['a']));
});
