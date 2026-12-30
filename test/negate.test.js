import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/negate.js';

test('negate', () => {
  assert.equal(run(['5']), '-5');
  assert.equal(run(['0']), '0');
});

test('negate rejects bad input', () => {
  assert.throws(() => run(['a']));
});
