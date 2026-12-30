import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hexagonal.js';

test('hexagonal', () => {
  assert.equal(run(['5']), '1 6 15 28 45');
});

test('hexagonal rejects bad input', () => {
  assert.throws(() => run(['0']));
});
