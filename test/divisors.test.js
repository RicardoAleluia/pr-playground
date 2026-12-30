import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/divisors.js';

test('divisors', () => {
  assert.equal(run(['36']), '1 2 3 4 6 9 12 18 36');
});

test('divisors rejects bad input', () => {
  assert.throws(() => run(['0']));
});
