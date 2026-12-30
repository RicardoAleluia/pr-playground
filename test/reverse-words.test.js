import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reverse-words.js';

test('reverse-words', () => {
  assert.equal(run(['one', 'two', 'three']), 'three two one');
});
