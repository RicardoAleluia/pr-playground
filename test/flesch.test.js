import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/flesch.js';

test('flesch', () => {
  assert.equal(run(['The cat sat on the mat.']), '116.1');
});

test('flesch rejects bad input', () => {
  assert.throws(() => run([]));
});
