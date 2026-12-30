import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gini.js';

test('gini', () => {
  assert.equal(run(['1', '1', '1']), '0');
  assert.equal(run(['0', '0', '0', '1']), '0.75');
});

test('gini rejects bad input', () => {
  assert.throws(() => run(['0']));
});
