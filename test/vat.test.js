import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/vat.js';

test('vat', () => {
  assert.equal(run(['100', '23']), '123.00');
});

test('vat rejects bad input', () => {
  assert.throws(() => run(['100']));
});
