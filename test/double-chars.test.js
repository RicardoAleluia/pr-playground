import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/double-chars.js';

test('double-chars', () => {
  assert.equal(run(['abc']), 'aabbcc');
});
