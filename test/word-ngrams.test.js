import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/word-ngrams.js';

test('word-ngrams', () => {
  assert.equal(run(['2', 'to', 'be', 'or']), 'to be\nbe or');
});

test('word-ngrams rejects bad input', () => {
  assert.throws(() => run(['4', 'to', 'be', 'or']));
});
