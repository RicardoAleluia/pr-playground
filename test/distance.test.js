import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/distance.js';

test('distance', () => {
  assert.equal(run(['0,0', '3,4']), '5');
  assert.equal(run(['0,0,0', '1,2,2']), '3');
});

test('distance rejects bad input', () => {
  assert.throws(() => run(['0,0']));
});
