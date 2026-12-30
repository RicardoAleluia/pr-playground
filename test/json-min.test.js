import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-min.js';

test('json-min', () => {
  assert.equal(run(['{ "a": [1, 2] }']), '{"a":[1,2]}');
});

test('json-min rejects bad input', () => {
  assert.throws(() => run(['{a}']));
});
