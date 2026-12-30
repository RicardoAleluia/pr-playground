import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/loan-cost.js';

test('loan-cost', () => {
  assert.equal(run(['1000', '12', '12']), '66.19');
  assert.equal(run(['1000', '0', '12']), '0.00');
});

test('loan-cost rejects bad input', () => {
  assert.throws(() => run(['1000', '12']));
});
