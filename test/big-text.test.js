import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/big-text.js';

test('big-text', () => {
  assert.equal(run(['42']), '     _\n|_|  _|\n  | |_');
});

test('big-text rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
