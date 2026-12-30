import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/e-digits.js';

test('e-digits', () => {
  assert.equal(run(['20']), '2.71828182845904523536');
});

test('e-digits rejects bad input', () => {
  assert.throws(() => run(['1001']));
});
