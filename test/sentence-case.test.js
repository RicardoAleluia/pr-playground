import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sentence-case.js';

test('sentence-case', () => {
  assert.equal(run(['HELLO THERE. how are YOU? fine']), 'Hello there. How are you? Fine');
});
