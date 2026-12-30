import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-sorted.js';

test('is-sorted', () => {
  assert.equal(run(['1', '2', '2', '5']), 'yes');
  assert.equal(run(['3', '1']), 'no');
});

test('is-sorted rejects bad input', () => {
  assert.throws(() => run(['a']));
});
