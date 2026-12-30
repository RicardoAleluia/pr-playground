import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/collatz.js';

test('collatz', () => {
  assert.equal(run(['6']), '6 3 10 5 16 8 4 2 1');
});

test('collatz rejects bad input', () => {
  assert.throws(() => run(['0']));
});
