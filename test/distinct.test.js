import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/distinct.js';

test('distinct', () => {
  assert.equal(run(['a', 'B', 'b', 'c']), '3');
});
