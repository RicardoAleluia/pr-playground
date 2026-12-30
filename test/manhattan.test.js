import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/manhattan.js';

test('manhattan', () => {
  assert.equal(run(['0,0', '3,4']), '7');
});

test('manhattan rejects bad input', () => {
  assert.throws(() => run(['0,0']));
});
