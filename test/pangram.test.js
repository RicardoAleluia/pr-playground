import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pangram.js';

test('pangram', () => {
  assert.equal(run(['The quick brown fox jumps over the lazy dog']), 'yes');
  assert.equal(run(['hello']), 'no');
});
