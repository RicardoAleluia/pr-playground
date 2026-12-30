import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/interest.js';

test('interest', () => {
  assert.equal(run(['1000', '5', '3']), '150.00');
});

test('interest rejects bad input', () => {
  assert.throws(() => run(['1000', '5']));
});
