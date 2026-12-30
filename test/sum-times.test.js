import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sum-times.js';

test('sum-times', () => {
  assert.equal(run(['1:30', '0:45']), '2:15');
  assert.equal(run(['20:00', '8:30']), '28:30');
});

test('sum-times rejects bad input', () => {
  assert.throws(() => run(['1:75']));
});
