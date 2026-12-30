import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/iban-digits.js';

test('iban-digits', () => {
  assert.equal(run(['GB', 'WEST12345698765432']), '82');
});

test('iban-digits rejects bad input', () => {
  assert.throws(() => run(['GB']));
});
