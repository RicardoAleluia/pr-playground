import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rotate.js';

test('rotate', () => {
  assert.equal(run(['1', 'a', 'b', 'c']), 'b c a');
  assert.equal(run(['-1', 'a', 'b', 'c']), 'c a b');
});

test('rotate rejects bad input', () => {
  assert.throws(() => run(['1']));
});
