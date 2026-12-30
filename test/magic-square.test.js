import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/magic-square.js';

test('magic-square', () => {
  assert.equal(run(['3']), '8 1 6\n3 5 7\n4 9 2');
});

test('magic-square rejects bad input', () => {
  assert.throws(() => run(['4']));
});
