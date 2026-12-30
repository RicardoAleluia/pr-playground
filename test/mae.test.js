import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mae.js';

test('mae', () => {
  assert.equal(run(['1,2,3,4', '1,2,3,8']), '1');
});

test('mae rejects bad input', () => {
  assert.throws(() => run(['1,2', '1']));
});
