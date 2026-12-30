import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/longest.js';

test('longest', () => {
  assert.equal(run(['a', 'abcd', 'abc']), 'abcd');
  assert.equal(run(['ab', 'cd']), 'ab');
});

test('longest rejects bad input', () => {
  assert.throws(() => run([]));
});
