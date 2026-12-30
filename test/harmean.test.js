import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/harmean.js';

test('harmean', () => {
  assert.equal(run(['40', '60']), '48');
});

test('harmean rejects bad input', () => {
  assert.throws(() => run(['0', '1']));
});
