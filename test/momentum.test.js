import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/momentum.js';

test('momentum', () => {
  assert.equal(run(['70', '5']), '350');
});

test('momentum rejects bad input', () => {
  assert.throws(() => run(['70']));
});
