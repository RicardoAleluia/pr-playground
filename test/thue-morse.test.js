import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/thue-morse.js';

test('thue-morse', () => {
  assert.equal(run(['8']), '01101001');
});

test('thue-morse rejects bad input', () => {
  assert.throws(() => run(['0']));
});
