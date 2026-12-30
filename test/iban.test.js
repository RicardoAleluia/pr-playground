import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/iban.js';

test('iban', () => {
  assert.equal(run(['GB82', 'WEST', '1234', '5698', '7654', '32']), 'valid');
  assert.equal(run(['GB83', 'WEST', '1234', '5698', '7654', '32']), 'invalid');
});

test('iban rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
