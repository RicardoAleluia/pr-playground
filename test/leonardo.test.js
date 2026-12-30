import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/leonardo.js';

test('leonardo', () => {
  assert.equal(run(['7']), '1 1 3 5 9 15 25');
});

test('leonardo rejects bad input', () => {
  assert.throws(() => run(['0']));
});
