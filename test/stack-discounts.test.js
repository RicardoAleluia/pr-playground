import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/stack-discounts.js';

test('stack-discounts', () => {
  assert.equal(run(['100', '20', '10']), '72.00');
});

test('stack-discounts rejects bad input', () => {
  assert.throws(() => run(['100']));
});
