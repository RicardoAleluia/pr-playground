import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/jaccard.js';

test('jaccard', () => {
  assert.equal(run(['a,b,c', 'b,c,d']), '0.5');
});

test('jaccard rejects bad input', () => {
  assert.throws(() => run(['a']));
});
