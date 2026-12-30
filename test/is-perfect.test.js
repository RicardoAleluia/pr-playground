import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-perfect.js';

test('is-perfect', () => {
  assert.equal(run(['28']), 'yes');
  assert.equal(run(['1']), 'no');
});

test('is-perfect rejects bad input', () => {
  assert.throws(() => run(['0']));
});
