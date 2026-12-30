import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reciprocal.js';

test('reciprocal', () => {
  assert.equal(run(['4']), '0.25');
});

test('reciprocal rejects bad input', () => {
  assert.throws(() => run(['0']));
});
