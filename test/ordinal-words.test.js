import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ordinal-words.js';

test('ordinal-words', () => {
  assert.equal(run(['21']), 'twenty-first');
  assert.equal(run(['40']), 'fortieth');
  assert.equal(run(['12']), 'twelfth');
});

test('ordinal-words rejects bad input', () => {
  assert.throws(() => run(['0']));
});
