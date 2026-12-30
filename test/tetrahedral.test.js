import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tetrahedral.js';

test('tetrahedral', () => {
  assert.equal(run(['5']), '1 4 10 20 35');
});

test('tetrahedral rejects bad input', () => {
  assert.throws(() => run(['0']));
});
