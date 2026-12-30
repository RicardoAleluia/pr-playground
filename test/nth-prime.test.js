import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nth-prime.js';

test('nth-prime', () => {
  assert.equal(run(['1']), '2');
  assert.equal(run(['10']), '29');
});

test('nth-prime rejects bad input', () => {
  assert.throws(() => run(['0']));
});
