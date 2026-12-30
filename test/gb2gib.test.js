import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gb2gib.js';

test('gb2gib', () => {
  assert.equal(run(['500']), '465.6613');
});

test('gb2gib rejects bad input', () => {
  assert.throws(() => run(['a']));
});
