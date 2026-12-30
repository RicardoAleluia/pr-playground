import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort-num.js';

test('sort-num', () => {
  assert.equal(run(['10', '9', '-1', '2.5']), '-1 2.5 9 10');
});

test('sort-num rejects bad input', () => {
  assert.throws(() => run(['a']));
});
