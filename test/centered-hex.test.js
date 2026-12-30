import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/centered-hex.js';

test('centered-hex', () => {
  assert.equal(run(['5']), '1 7 19 37 61');
});

test('centered-hex rejects bad input', () => {
  assert.throws(() => run(['0']));
});
