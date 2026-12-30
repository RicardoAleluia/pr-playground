import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bmi.js';

test('bmi', () => {
  assert.equal(run(['70', '1.75']), '22.9');
});

test('bmi rejects bad input', () => {
  assert.throws(() => run(['70']));
});
