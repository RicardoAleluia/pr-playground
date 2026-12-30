import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-get.js';

test('json-get', () => {
  assert.equal(run(['user.tags.1', '{"user": {"tags": ["a", "b"]}}']), 'b');
  assert.equal(run(['a', '{"a": {"b": 1}}']), '{"b":1}');
});

test('json-get rejects bad input', () => {
  assert.throws(() => run(['x', '{"a": 1}']));
  assert.throws(() => run(['a', '{a}']));
});
