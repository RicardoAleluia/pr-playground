import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tsp2ml.js';

test('tsp2ml', () => {
  assert.equal(run(['3']), '14.7868');
});

test('tsp2ml rejects bad input', () => {
  assert.throws(() => run(['a']));
});
