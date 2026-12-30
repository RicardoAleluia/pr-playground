import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/permutations.js';

test('permutations', () => {
  assert.equal(run(['a', 'b', 'c']), 'a b c\na c b\nb a c\nb c a\nc a b\nc b a');
});

test('permutations rejects bad input', () => {
  assert.throws(() => run([]));
});
