import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort-natural.js';

test('sort-natural', () => {
  assert.equal(run(['file10', 'file2', 'file1']), 'file1 file2 file10');
});
