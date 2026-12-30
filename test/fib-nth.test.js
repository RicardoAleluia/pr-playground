import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fib-nth.js';

test('fib-nth', () => {
  assert.equal(run(['100']), '354224848179261915075');
  assert.equal(run(['0']), '0');
});

test('fib-nth rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
