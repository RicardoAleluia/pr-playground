import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/intersect.js';

test('intersect', () => {
  assert.equal(run(['a,b,c', 'b,c,d']), 'b,c');
  assert.equal(run(['a', 'b']), 'none');
});

test('intersect rejects bad input', () => {
  assert.throws(() => run(['a,b']));
});
