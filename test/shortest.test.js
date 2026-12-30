import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/shortest.js';

test('shortest', () => {
  assert.equal(run(['abc', 'a', 'ab']), 'a');
});

test('shortest rejects bad input', () => {
  assert.throws(() => run([]));
});
