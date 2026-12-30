import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/parity-bit.js';

test('parity-bit', () => {
  assert.equal(run(['1011']), '1');
  assert.equal(run(['1001']), '0');
});

test('parity-bit rejects bad input', () => {
  assert.throws(() => run(['12']));
});
