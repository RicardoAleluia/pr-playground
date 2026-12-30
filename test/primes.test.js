import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/primes.js';

test('primes', () => {
  assert.equal(run(['20']), '2 3 5 7 11 13 17 19');
});

test('primes rejects bad input', () => {
  assert.throws(() => run(['x']));
});
