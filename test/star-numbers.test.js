import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/star-numbers.js';

test('star-numbers', () => {
  assert.equal(run(['5']), '1 13 37 73 121');
});

test('star-numbers rejects bad input', () => {
  assert.throws(() => run(['0']));
});
