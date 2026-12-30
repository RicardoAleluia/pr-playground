import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-coprime.js';

test('is-coprime', () => {
  assert.equal(run(['8', '15']), 'yes');
  assert.equal(run(['8', '12']), 'no');
});

test('is-coprime rejects bad input', () => {
  assert.throws(() => run(['8']));
});
