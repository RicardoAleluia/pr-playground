import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/missing-letters.js';

test('missing-letters', () => {
  assert.equal(run(['the quick brown fox jumps over the dog']), 'alyz');
  assert.equal(run(['abcdefghijklmnopqrstuvwxyz']), 'none');
});
