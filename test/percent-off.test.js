import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/percent-off.js';

test('percent-off', () => {
  assert.equal(run(['80', '60']), '25%');
});

test('percent-off rejects bad input', () => {
  assert.throws(() => run(['60', '80']));
});
