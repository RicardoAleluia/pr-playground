import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rmse.js';

test('rmse', () => {
  assert.equal(run(['1,2,3,4', '1,2,3,8']), '2');
});

test('rmse rejects bad input', () => {
  assert.throws(() => run(['1,2', '1']));
});
