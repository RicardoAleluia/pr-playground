import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/std-error.js';

test('std-error', () => {
  assert.equal(run(['1', '2', '3', '4', '5']), '0.7071');
});

test('std-error rejects bad input', () => {
  assert.throws(() => run(['1']));
});
