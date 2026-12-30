import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/skewness.js';

test('skewness', () => {
  assert.equal(run(['1', '2', '3']), '0');
  assert.equal(run(['0', '0', '3']), '0.7071');
});

test('skewness rejects bad input', () => {
  assert.throws(() => run(['5', '5']));
});
