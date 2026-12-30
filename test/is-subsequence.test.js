import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-subsequence.js';

test('is-subsequence', () => {
  assert.equal(run(['ace', 'abcde']), 'yes');
  assert.equal(run(['aec', 'abcde']), 'no');
});

test('is-subsequence rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
