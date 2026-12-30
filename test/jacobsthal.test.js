import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/jacobsthal.js';

test('jacobsthal', () => {
  assert.equal(run(['7']), '0 1 1 3 5 11 21');
});

test('jacobsthal rejects bad input', () => {
  assert.throws(() => run(['0']));
});
