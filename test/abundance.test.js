import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/abundance.js';

test('abundance', () => {
  assert.equal(run(['12']), 'abundant');
  assert.equal(run(['6']), 'perfect');
  assert.equal(run(['8']), 'deficient');
});

test('abundance rejects bad input', () => {
  assert.throws(() => run(['0']));
});
