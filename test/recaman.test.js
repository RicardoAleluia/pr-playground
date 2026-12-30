import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/recaman.js';

test('recaman', () => {
  assert.equal(run(['10']), '0 1 3 6 2 7 13 20 12 21');
});

test('recaman rejects bad input', () => {
  assert.throws(() => run(['0']));
});
