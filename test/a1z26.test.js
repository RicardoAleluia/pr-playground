import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/a1z26.js';

test('a1z26', () => {
  assert.equal(run(['hi', 'bob']), '8-9 2-15-2');
});
