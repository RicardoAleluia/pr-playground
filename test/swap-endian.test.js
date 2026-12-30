import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/swap-endian.js';

test('swap-endian', () => {
  assert.equal(run(['12345678']), '78563412');
});

test('swap-endian rejects bad input', () => {
  assert.throws(() => run(['123']));
});
