import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/singles.js';

test('singles', () => {
  assert.equal(run(['a', 'b', 'a', 'c']), 'b c');
  assert.equal(run(['a', 'a']), 'none');
});
