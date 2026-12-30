import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-fib.js';

test('is-fib', () => {
  assert.equal(run(['21']), 'yes');
  assert.equal(run(['22']), 'no');
});

test('is-fib rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
