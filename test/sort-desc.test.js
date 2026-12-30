import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort-desc.js';

test('sort-desc', () => {
  assert.equal(run(['banana', 'apple', 'cherry']), 'cherry banana apple');
});
