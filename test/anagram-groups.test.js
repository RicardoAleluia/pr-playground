import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/anagram-groups.js';

test('anagram-groups', () => {
  assert.equal(run(['eat', 'tan', 'tea', 'nat', 'bat']), 'eat tea\ntan nat\nbat');
});
