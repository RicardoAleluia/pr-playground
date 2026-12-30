import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/twin-primes.js';

test('twin-primes', () => {
  assert.equal(run(['20']), '(3, 5) (5, 7) (11, 13) (17, 19)');
  assert.equal(run(['4']), 'none');
});

test('twin-primes rejects bad input', () => {
  assert.throws(() => run(['0']));
});
