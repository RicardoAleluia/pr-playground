import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/word-variety.js';

test('word-variety', () => {
  assert.equal(run(['the', 'cat', 'and', 'the', 'dog']), '80%');
});

test('word-variety rejects bad input', () => {
  assert.throws(() => run([]));
});
