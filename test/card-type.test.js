import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/card-type.js';

test('card-type', () => {
  assert.equal(run(['4111', '1111', '1111', '1111']), 'Visa');
  assert.equal(run(['3782', '822463', '10005']), 'American Express');
  assert.equal(run(['9999']), 'unknown');
});

test('card-type rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
