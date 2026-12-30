import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/common-words.js';

test('common-words', () => {
  assert.equal(run(['the red car', 'a red fast car']), 'red car');
  assert.equal(run(['one', 'two']), 'none');
});

test('common-words rejects bad input', () => {
  assert.throws(() => run(['one']));
});
