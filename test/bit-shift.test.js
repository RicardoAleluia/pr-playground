import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bit-shift.js';

test('bit-shift', () => {
  assert.equal(run(['5', '2']), '20');
  assert.equal(run(['20', '-2']), '5');
});

test('bit-shift rejects bad input', () => {
  assert.throws(() => run(['5']));
});
