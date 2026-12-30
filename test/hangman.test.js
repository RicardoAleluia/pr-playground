import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hangman.js';

test('hangman', () => {
  assert.equal(run(['banana', 'an']), '_ a n a n a');
});

test('hangman rejects bad input', () => {
  assert.throws(() => run([]));
});
