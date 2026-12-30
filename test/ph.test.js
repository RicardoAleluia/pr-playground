import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ph.js';

test('ph', () => {
  assert.equal(run(['0.001']), '3');
});

test('ph rejects bad input', () => {
  assert.throws(() => run(['0']));
});
