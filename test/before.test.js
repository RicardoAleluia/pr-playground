import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/before.js';

test('before', () => {
  assert.equal(run(['@', 'ana@home']), 'ana');
});

test('before rejects bad input', () => {
  assert.throws(() => run([]));
});
