import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/perrin.js';

test('perrin', () => {
  assert.equal(run(['8']), '3 0 2 3 2 5 5 7');
});

test('perrin rejects bad input', () => {
  assert.throws(() => run(['0']));
});
