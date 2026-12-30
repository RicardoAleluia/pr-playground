import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/aba.js';

test('aba', () => {
  assert.equal(run(['021000021']), 'valid');
  assert.equal(run(['021000022']), 'invalid');
});

test('aba rejects bad input', () => {
  assert.throws(() => run(['123']));
});
