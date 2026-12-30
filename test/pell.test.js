import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pell.js';

test('pell', () => {
  assert.equal(run(['6']), '0 1 2 5 12 29');
});

test('pell rejects bad input', () => {
  assert.throws(() => run(['0']));
});
