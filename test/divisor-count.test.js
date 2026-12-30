import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/divisor-count.js';

test('divisor-count', () => {
  assert.equal(run(['36']), '9');
});

test('divisor-count rejects bad input', () => {
  assert.throws(() => run(['0']));
});
