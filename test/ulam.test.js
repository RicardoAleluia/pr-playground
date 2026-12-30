import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ulam.js';

test('ulam', () => {
  assert.equal(run(['8']), '1 2 3 4 6 8 11 13');
});

test('ulam rejects bad input', () => {
  assert.throws(() => run(['0']));
});
