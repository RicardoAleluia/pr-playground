import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/replace.js';

test('replace', () => {
  assert.equal(run(['a', 'o', 'banana']), 'bonono');
});

test('replace rejects bad input', () => {
  assert.throws(() => run(['a']));
});
