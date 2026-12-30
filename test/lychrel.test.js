import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lychrel.js';

test('lychrel', () => {
  assert.equal(run(['87']), '87 165 726 1353 4884');
  assert.equal(run(['196']), 'no palindrome in 50 steps');
});

test('lychrel rejects bad input', () => {
  assert.throws(() => run(['0']));
});
