import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/parallel-ohms.js';

test('parallel-ohms', () => {
  assert.equal(run(['100', '100']), '50');
  assert.equal(run(['3', '6']), '2');
});

test('parallel-ohms rejects bad input', () => {
  assert.throws(() => run(['0']));
});
