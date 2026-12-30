import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/uniq-lines.js';

test('uniq-lines', () => {
  assert.equal(run(['a\nb\na']), 'a\nb');
});
