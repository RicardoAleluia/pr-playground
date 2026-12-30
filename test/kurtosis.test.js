import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kurtosis.js';

test('kurtosis', () => {
  assert.equal(run(['1', '-1']), '-2');
});

test('kurtosis rejects bad input', () => {
  assert.throws(() => run(['5', '5']));
});
