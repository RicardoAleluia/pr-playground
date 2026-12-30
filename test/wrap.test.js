import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/wrap.js';

test('wrap', () => {
  assert.equal(run(['7', 'one two three four']), 'one two\nthree\nfour');
});

test('wrap rejects bad input', () => {
  assert.throws(() => run(['x', 'a']));
});
