import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sample-stdev.js';

test('sample-stdev', () => {
  assert.equal(run(['1', '2', '3', '4', '5']), '1.5811');
});

test('sample-stdev rejects bad input', () => {
  assert.throws(() => run(['1']));
});
