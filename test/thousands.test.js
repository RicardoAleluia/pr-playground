import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/thousands.js';

test('thousands', () => {
  assert.equal(run(['1234567.5']), '1,234,567.5');
});

test('thousands rejects bad input', () => {
  assert.throws(() => run(['x']));
});
