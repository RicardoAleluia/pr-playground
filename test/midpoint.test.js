import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/midpoint.js';

test('midpoint', () => {
  assert.equal(run(['0,0', '4,6']), '2,3');
});

test('midpoint rejects bad input', () => {
  assert.throws(() => run(['0,0']));
});
