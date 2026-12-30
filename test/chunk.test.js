import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chunk.js';

test('chunk', () => {
  assert.equal(run(['4', '1234567890']), '1234 5678 90');
});

test('chunk rejects bad input', () => {
  assert.throws(() => run(['0', 'abc']));
});
