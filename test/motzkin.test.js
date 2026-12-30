import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/motzkin.js';

test('motzkin', () => {
  assert.equal(run(['7']), '1 1 2 4 9 21 51');
});

test('motzkin rejects bad input', () => {
  assert.throws(() => run(['0']));
});
