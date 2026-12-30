import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hourly2salary.js';

test('hourly2salary', () => {
  assert.equal(run(['10']), '20800.00');
  assert.equal(run(['10', '35']), '18200.00');
});

test('hourly2salary rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
