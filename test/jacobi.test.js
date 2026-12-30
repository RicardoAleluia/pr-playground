import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/jacobi.js';

test('jacobi', () => {
  assert.equal(run(['2', '7']), '1');
  assert.equal(run(['5', '21']), '1');
  assert.equal(run(['3', '9']), '0');
});

test('jacobi rejects bad input', () => {
  assert.throws(() => run(['3', '8']));
});
