import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/words.js';

test('words', () => {
  assert.equal(run(['one two', 'three']), '3');
  assert.equal(run([]), '0');
});
