import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort-num-desc.js';

test('sort-num-desc', () => {
  assert.equal(run(['10', '9', '-1', '2.5']), '10 9 2.5 -1');
});

test('sort-num-desc rejects bad input', () => {
  assert.throws(() => run(['a']));
});
