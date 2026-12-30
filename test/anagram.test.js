import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/anagram.js';

test('anagram', () => {
  assert.equal(run(['Listen', 'silent']), 'yes');
  assert.equal(run(['abc', 'abd']), 'no');
});

test('anagram rejects bad input', () => {
  assert.throws(() => run(['one']));
});
