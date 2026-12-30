import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fib.js';

test('fib', () => {
  assert.equal(run(['7']), '0 1 1 2 3 5 8');
  assert.equal(run(['1']), '0');
});

test('fib rejects bad input', () => {
  assert.throws(() => run(['0']));
});
