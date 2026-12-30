import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/spearman.js';

test('spearman', () => {
  assert.equal(run(['1,2,3', '10,20,900']), '1');
  assert.equal(run(['1,2,3', '3,2,1']), '-1');
});

test('spearman rejects bad input', () => {
  assert.throws(() => run(['1,1', '1,2']));
});
