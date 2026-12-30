import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lix.js';

test('lix', () => {
  assert.equal(run(['The cat sat on the mat.']), '6.0');
  assert.equal(run(['Extraordinary circumstances require attention.']), '104.0');
});

test('lix rejects bad input', () => {
  assert.throws(() => run([]));
});
