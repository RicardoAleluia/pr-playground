import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/freq.js';

test('freq', () => {
  assert.equal(run(['banana']), 'a:3 n:2 b:1');
});
