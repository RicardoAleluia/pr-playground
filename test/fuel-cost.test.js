import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fuel-cost.js';

test('fuel-cost', () => {
  assert.equal(run(['300', '6', '1.75']), '31.50');
});

test('fuel-cost rejects bad input', () => {
  assert.throws(() => run(['300', '6']));
});
