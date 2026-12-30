import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/duplicates.js';

test('duplicates', () => {
  assert.equal(run(['a', 'b', 'a', 'c', 'b', 'a']), 'a b');
  assert.equal(run(['a', 'b']), 'none');
});
