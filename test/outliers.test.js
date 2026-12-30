import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/outliers.js';

test('outliers', () => {
  assert.equal(run(['10', '12', '11', '13', '12', '95']), '95');
  assert.equal(run(['1', '2', '3']), 'none');
});

test('outliers rejects bad input', () => {
  assert.throws(() => run(['a']));
});
