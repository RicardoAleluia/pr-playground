import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hull.js';

test('hull', () => {
  assert.equal(run(['0,0', '2,0', '1,1', '2,2', '0,2']), '0,0 2,0 2,2 0,2');
});

test('hull rejects bad input', () => {
  assert.throws(() => run(['0,0', '1,1']));
});
