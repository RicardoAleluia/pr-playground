import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/consonants.js';

test('consonants', () => {
  assert.equal(run(['Hello', 'world']), '7');
  assert.equal(run(['aeiou']), '0');
});
