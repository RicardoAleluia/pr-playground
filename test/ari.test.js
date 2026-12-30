import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ari.js';

test('ari', () => {
  assert.equal(run(['The cat sat on the mat.']), '-5.1');
});

test('ari rejects bad input', () => {
  assert.throws(() => run([]));
});
