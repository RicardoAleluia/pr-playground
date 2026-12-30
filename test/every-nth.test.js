import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/every-nth.js';

test('every-nth', () => {
  assert.equal(run(['2', 'a', 'b', 'c', 'd', 'e']), 'b d');
});

test('every-nth rejects bad input', () => {
  assert.throws(() => run(['0', 'a']));
});
