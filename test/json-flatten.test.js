import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-flatten.js';

test('json-flatten', () => {
  assert.equal(run(['{"a": {"b": 1, "c": [2, 3]}}']), '{"a.b":1,"a.c.0":2,"a.c.1":3}');
});

test('json-flatten rejects bad input', () => {
  assert.throws(() => run(['5']));
  assert.throws(() => run(['{a}']));
});
