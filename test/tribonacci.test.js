import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tribonacci.js';

test('tribonacci', () => {
  assert.equal(run(['8']), '0 0 1 1 2 4 7 13');
});

test('tribonacci rejects bad input', () => {
  assert.throws(() => run(['0']));
});
