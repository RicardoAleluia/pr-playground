import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fermat-numbers.js';

test('fermat-numbers', () => {
  assert.equal(run(['5']), '3 5 17 257 65537');
});

test('fermat-numbers rejects bad input', () => {
  assert.throws(() => run(['11']));
});
