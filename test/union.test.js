import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/union.js';

test('union', () => {
  assert.equal(run(['a,b', 'b,c']), 'a,b,c');
});

test('union rejects bad input', () => {
  assert.throws(() => run(['a,b']));
});
