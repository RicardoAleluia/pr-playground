import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/floz2ml.js';

test('floz2ml', () => {
  assert.equal(run(['8']), '236.5882');
});

test('floz2ml rejects bad input', () => {
  assert.throws(() => run(['a']));
});
