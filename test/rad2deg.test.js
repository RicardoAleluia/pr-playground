import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rad2deg.js';

test('rad2deg', () => {
  assert.equal(run(['0']), '0');
  assert.equal(run(['1']), '57.29578');
});

test('rad2deg rejects bad input', () => {
  assert.throws(() => run(['x']));
});
