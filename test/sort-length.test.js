import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sort-length.js';

test('sort-length', () => {
  assert.equal(run(['ccc', 'a', 'bb']), 'a bb ccc');
});
