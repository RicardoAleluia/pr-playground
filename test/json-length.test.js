import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-length.js';

test('json-length', () => {
  assert.equal(run(['[1,2,3]']), '3');
  assert.equal(run(['{"a": 1}']), '1');
});

test('json-length rejects bad input', () => {
  assert.throws(() => run(['5']));
});
