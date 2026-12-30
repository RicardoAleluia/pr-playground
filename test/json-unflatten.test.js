import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-unflatten.js';

test('json-unflatten', () => {
  assert.equal(run(['{"a.b": 1, "a.c": 2, "d": 3}']), '{"a":{"b":1,"c":2},"d":3}');
});

test('json-unflatten rejects bad input', () => {
  assert.throws(() => run(['{"a": 1, "a.b": 2}']));
  assert.throws(() => run(['[1]']));
});
