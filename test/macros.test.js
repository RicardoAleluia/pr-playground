import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/macros.js';

test('macros', () => {
  assert.equal(run(['30', '50', '10']), '410');
});

test('macros rejects bad input', () => {
  assert.throws(() => run(['30', '50']));
});
