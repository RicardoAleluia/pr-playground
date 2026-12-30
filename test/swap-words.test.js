import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/swap-words.js';

test('swap-words', () => {
  assert.equal(run(['cat', 'dog', 'the', 'cat', 'chased', 'the', 'dog.']), 'the dog chased the cat.');
});

test('swap-words rejects bad input', () => {
  assert.throws(() => run(['cat', 'dog']));
});
