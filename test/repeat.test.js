import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/repeat.js';

test('repeat', () => {
  assert.equal(run(['3', 'ab']), 'ababab');
});

test('repeat rejects bad input', () => {
  assert.throws(() => run(['x', 'ab']));
});
