import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-keys.js';

test('json-keys', () => {
  assert.equal(run(['{"a": {"b": 1}, "c": [2]}']), 'a\na.b\nc\nc.0');
  assert.equal(run(['5']), 'none');
});

test('json-keys rejects bad input', () => {
  assert.throws(() => run(['{a}']));
});
