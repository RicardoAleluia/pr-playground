import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cross.js';

test('cross', () => {
  assert.equal(run(['1,2,3', '4,5,6']), '-3,6,-3');
});

test('cross rejects bad input', () => {
  assert.throws(() => run(['1,2', '3,4']));
});
