import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/k2c.js';

test('k2c', () => {
  assert.equal(run(['300']), '26.85');
});

test('k2c rejects bad input', () => {
  assert.throws(() => run(['x']));
});
