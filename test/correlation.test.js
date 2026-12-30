import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/correlation.js';

test('correlation', () => {
  assert.equal(run(['1,2,3', '2,4,6']), '1');
  assert.equal(run(['1,2,3', '3,2,1']), '-1');
});

test('correlation rejects bad input', () => {
  assert.throws(() => run(['1,2', '1']));
  assert.throws(() => run(['1,1', '1,2']));
});
