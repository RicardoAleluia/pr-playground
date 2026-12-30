import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/deltas.js';

test('deltas', () => {
  assert.equal(run(['1', '4', '9', '7']), '3 5 -2');
});

test('deltas rejects bad input', () => {
  assert.throws(() => run(['1']));
});
