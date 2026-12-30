import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/squarefree.js';

test('squarefree', () => {
  assert.equal(run(['12']), '1 2 3 5 6 7 10 11');
});

test('squarefree rejects bad input', () => {
  assert.throws(() => run(['0']));
});
