import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/justify.js';

test('justify', () => {
  assert.equal(run(['14', 'one', 'two', 'three']), 'one  two three');
  assert.equal(run(['16', 'one', 'two', 'three']), 'one   two  three');
});

test('justify rejects bad input', () => {
  assert.throws(() => run(['0', 'a']));
});
