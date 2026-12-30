import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/break-even.js';

test('break-even', () => {
  assert.equal(run(['1000', '25', '15']), '100');
  assert.equal(run(['1001', '25', '15']), '101');
});

test('break-even rejects bad input', () => {
  assert.throws(() => run(['1000', '10', '15']));
});
