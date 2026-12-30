import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/word-freq.js';

test('word-freq', () => {
  assert.equal(run(['the', 'cat', 'The', 'dog']), 'the: 2\ncat: 1\ndog: 1');
});
