import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nth.js';

test('nth', () => {
  assert.equal(run(['2', 'a', 'b', 'c']), 'b');
});

test('nth rejects bad input', () => {
  assert.throws(() => run(['4', 'a', 'b', 'c']));
  assert.throws(() => run(['0', 'a']));
});
