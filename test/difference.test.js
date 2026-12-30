import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/difference.js';

test('difference', () => {
  assert.equal(run(['a,b,c', 'b,d']), 'a,c');
  assert.equal(run(['a', 'a']), 'none');
});

test('difference rejects bad input', () => {
  assert.throws(() => run(['a,b']));
});
