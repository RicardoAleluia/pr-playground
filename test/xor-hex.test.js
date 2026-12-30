import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/xor-hex.js';

test('xor-hex', () => {
  assert.equal(run(['0f0f', 'ffff']), 'f0f0');
});

test('xor-hex rejects bad input', () => {
  assert.throws(() => run(['0f', 'ffff']));
});
