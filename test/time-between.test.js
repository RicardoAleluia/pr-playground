import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/time-between.js';

test('time-between', () => {
  assert.equal(run(['09:00', '17:30']), '8h 30m');
  assert.equal(run(['22:00', '06:00']), '8h 0m');
});

test('time-between rejects bad input', () => {
  assert.throws(() => run(['09:00']));
});
