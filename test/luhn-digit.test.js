import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/luhn-digit.js';

test('luhn-digit', () => {
  assert.equal(run(['7992739871']), '3');
});

test('luhn-digit rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
