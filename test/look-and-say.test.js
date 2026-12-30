import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/look-and-say.js';

test('look-and-say', () => {
  assert.equal(run(['5']), '1 11 21 1211 111221');
});

test('look-and-say rejects bad input', () => {
  assert.throws(() => run(['0']));
});
