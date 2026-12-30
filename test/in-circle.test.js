import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/in-circle.js';

test('in-circle', () => {
  assert.equal(run(['0,0', '5', '3,4']), 'yes');
  assert.equal(run(['0,0', '5', '4,4']), 'no');
});

test('in-circle rejects bad input', () => {
  assert.throws(() => run(['0,0', '5']));
});
