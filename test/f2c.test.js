import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/f2c.js';

test('f2c', () => {
  assert.equal(run(['212']), '100');
  assert.equal(run(['100']), '37.78');
});

test('f2c rejects bad input', () => {
  assert.throws(() => run(['x']));
});
