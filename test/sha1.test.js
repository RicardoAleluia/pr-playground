import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sha1.js';

test('sha1', () => {
  assert.equal(run(['abc']), 'a9993e364706816aba3e25717850c26c9cd0d89d');
});
