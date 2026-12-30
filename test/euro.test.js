import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/euro.js';

test('euro', () => {
  assert.equal(run(['1234567.5']), '1 234 567,50 €');
  assert.equal(run(['-3']), '-3,00 €');
});

test('euro rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
