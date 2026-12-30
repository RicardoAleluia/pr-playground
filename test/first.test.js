import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/first.js';

test('first', () => {
  assert.equal(run(['a', 'b', 'c']), 'a');
});

test('first rejects bad input', () => {
  assert.throws(() => run([]));
});
