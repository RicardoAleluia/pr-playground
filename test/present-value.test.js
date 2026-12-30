import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/present-value.js';

test('present-value', () => {
  assert.equal(run(['121', '10', '2']), '100.00');
});

test('present-value rejects bad input', () => {
  assert.throws(() => run(['121', '10']));
});
