import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/popcount.js';

test('popcount', () => {
  assert.equal(run(['255']), '8');
});

test('popcount rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
