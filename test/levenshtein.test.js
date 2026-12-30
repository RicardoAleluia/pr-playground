import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/levenshtein.js';

test('levenshtein', () => {
  assert.equal(run(['kitten', 'sitting']), '3');
  assert.equal(run(['same', 'same']), '0');
});

test('levenshtein rejects bad input', () => {
  assert.throws(() => run(['one']));
});
