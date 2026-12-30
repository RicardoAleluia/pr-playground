import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/iban-format.js';

test('iban-format', () => {
  assert.equal(run(['gb82west12345698765432']), 'GB82 WEST 1234 5698 7654 32');
});

test('iban-format rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
