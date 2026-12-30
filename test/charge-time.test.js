import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/charge-time.js';

test('charge-time', () => {
  assert.equal(run(['60', '11', '20', '80']), '3h 16m');
});

test('charge-time rejects bad input', () => {
  assert.throws(() => run(['60', '11', '80', '20']));
});
