import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/columns.js';

test('columns', () => {
  assert.equal(run(['2', 'apple', 'fig', 'kiwi']), 'apple  fig\nkiwi');
});

test('columns rejects bad input', () => {
  assert.throws(() => run(['0', 'a']));
});
