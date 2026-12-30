import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/regression.js';

test('regression', () => {
  assert.equal(run(['1,2,3', '3,5,7']), 'y = 2x + 1');
  assert.equal(run(['1,2', '1,3']), 'y = 2x - 1');
});

test('regression rejects bad input', () => {
  assert.throws(() => run(['1,1', '1,2']));
});
