import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pig-latin.js';

test('pig-latin', () => {
  assert.equal(run(['string', 'apple']), 'ingstray appleway');
  assert.equal(run(['Hello, world']), 'ellohay, orldway');
});
