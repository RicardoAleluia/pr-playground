import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/discount.js';

test('discount', () => {
  assert.equal(run(['80', '25']), '60.00');
});

test('discount rejects bad input', () => {
  assert.throws(() => run(['80', '120']));
});
