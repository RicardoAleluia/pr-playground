import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/palindromes.js';

test('palindromes', () => {
  assert.equal(run(['40']), '1 2 3 4 5 6 7 8 9 11 22 33');
});

test('palindromes rejects bad input', () => {
  assert.throws(() => run(['0']));
});
