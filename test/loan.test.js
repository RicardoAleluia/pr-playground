import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/loan.js';

test('loan', () => {
  assert.equal(run(['1000', '12', '12']), '88.85');
  assert.equal(run(['1200', '0', '12']), '100.00');
});

test('loan rejects bad input', () => {
  assert.throws(() => run(['1000', '12']));
});
