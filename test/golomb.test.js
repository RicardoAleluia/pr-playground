import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/golomb.js';

test('golomb', () => {
  assert.equal(run(['10']), '1 2 2 3 3 4 4 4 5 5');
});

test('golomb rejects bad input', () => {
  assert.throws(() => run(['0']));
});
