import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/amortization.js';

test('amortization', () => {
  assert.equal(run(['1000', '12', '12', '2']), '1: interest 10.00, capital 78.85, left 921.15\n2: interest 9.21, capital 79.64, left 841.51');
});

test('amortization rejects bad input', () => {
  assert.throws(() => run(['1000', '12']));
});
