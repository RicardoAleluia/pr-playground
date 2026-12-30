import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ev-cost.js';

test('ev-cost', () => {
  assert.equal(run(['300', '16', '0.25']), '12.00');
});

test('ev-cost rejects bad input', () => {
  assert.throws(() => run(['300', '16']));
});
