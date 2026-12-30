import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/geometric.js';

test('geometric', () => {
  assert.equal(run(['3', '2', '4']), '3 6 12 24');
  assert.equal(run(['8', '0.5', '3']), '8 4 2');
});

test('geometric rejects bad input', () => {
  assert.throws(() => run(['3', '2']));
});
