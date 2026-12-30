import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/last.js';

test('last', () => {
  assert.equal(run(['a', 'b', 'c']), 'c');
});

test('last rejects bad input', () => {
  assert.throws(() => run([]));
});
