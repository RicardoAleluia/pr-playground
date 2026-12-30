import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/energy-cost.js';

test('energy-cost', () => {
  assert.equal(run(['1500', '10', '0.2']), '3.00');
});

test('energy-cost rejects bad input', () => {
  assert.throws(() => run(['1500', '10']));
});
