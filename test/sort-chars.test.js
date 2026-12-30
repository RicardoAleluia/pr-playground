import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort-chars.js';

test('sort-chars', () => {
  assert.equal(run(['hello']), 'ehllo');
});
