import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/longest-run.js';

test('longest-run', () => {
  assert.equal(run(['aabbbbcc']), 'bbbb');
});

test('longest-run rejects bad input', () => {
  assert.throws(() => run([]));
});
