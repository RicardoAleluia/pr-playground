import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/group.js';

test('group', () => {
  assert.equal(run(['2', 'a', 'b', 'c']), 'a b\nc');
});

test('group rejects bad input', () => {
  assert.throws(() => run(['0', 'a']));
});
