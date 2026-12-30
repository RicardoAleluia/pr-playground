import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/interleave.js';

test('interleave', () => {
  assert.equal(run(['abc', '12345']), 'a1b2c345');
});

test('interleave rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
