import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fletcher16.js';

test('fletcher16', () => {
  assert.equal(run(['abcde']), 'c8f0');
});
