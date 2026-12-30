import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sym-diff.js';

test('sym-diff', () => {
  assert.equal(run(['a,b,c', 'b,d']), 'a,c,d');
  assert.equal(run(['a', 'a']), 'none');
});

test('sym-diff rejects bad input', () => {
  assert.throws(() => run(['a,b']));
});
