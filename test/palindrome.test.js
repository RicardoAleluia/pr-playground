import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/palindrome.js';

test('palindrome', () => {
  assert.equal(run(['A man, a plan, a canal: Panama']), 'yes');
  assert.equal(run(['hello']), 'no');
});

test('palindrome rejects bad input', () => {
  assert.throws(() => run([]));
});
