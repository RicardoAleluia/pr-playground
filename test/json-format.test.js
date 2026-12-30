import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-format.js';

test('json-format', () => {
  assert.equal(run(['{"a":[1]}']), '{\n  "a": [\n    1\n  ]\n}');
});

test('json-format rejects bad input', () => {
  assert.throws(() => run(['{']));
});
