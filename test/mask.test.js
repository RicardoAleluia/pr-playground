import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mask.js';

test('mask', () => {
  assert.equal(run(['4', '1234567890']), '******7890');
  assert.equal(run(['0', 'abc']), '***');
});

test('mask rejects bad input', () => {
  assert.throws(() => run(['x', 'abc']));
});
