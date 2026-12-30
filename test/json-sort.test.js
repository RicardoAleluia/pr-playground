import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-sort.js';

test('json-sort', () => {
  assert.equal(run(['{"b": 1, "a": {"d": 2, "c": 3}}']), '{"a":{"c":3,"d":2},"b":1}');
});

test('json-sort rejects bad input', () => {
  assert.throws(() => run(['{b}']));
});
