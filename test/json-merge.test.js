import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-merge.js';

test('json-merge', () => {
  assert.equal(run(['{"a": {"b": 1}}', '{"a": {"c": 2}}']), '{"a":{"b":1,"c":2}}');
});

test('json-merge rejects bad input', () => {
  assert.throws(() => run(['[1]']));
});
