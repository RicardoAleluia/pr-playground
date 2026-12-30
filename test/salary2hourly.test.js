import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/salary2hourly.js';

test('salary2hourly', () => {
  assert.equal(run(['20800']), '10.00');
});

test('salary2hourly rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
