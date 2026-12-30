import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/numbered.js';

test('numbered', () => {
  assert.equal(run(['plan', 'build']), '1. plan\n2. build');
});

test('numbered rejects bad input', () => {
  assert.throws(() => run([]));
});
