import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ngrams.js';

test('ngrams', () => {
  assert.equal(run(['2', 'hello']), 'he el ll lo');
});

test('ngrams rejects bad input', () => {
  assert.throws(() => run(['9', 'hello']));
});
