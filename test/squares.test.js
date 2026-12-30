import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/squares.js';

test('squares', () => {
  assert.equal(run(['5']), '1 4 9 16 25');
});

test('squares rejects bad input', () => {
  assert.throws(() => run(['0']));
});
