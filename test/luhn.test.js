import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/luhn.js';

test('luhn', () => {
  assert.equal(run(['79927398713']), 'valid');
  assert.equal(run(['79927398710']), 'invalid');
});

test('luhn rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
