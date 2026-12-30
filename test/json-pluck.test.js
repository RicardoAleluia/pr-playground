import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-pluck.js';

test('json-pluck', () => {
  assert.equal(run(['name', '[{"name": "Ana"}, {"name": "Rui"}]']), 'Ana\nRui');
  assert.equal(run(['x', '[{"name": "Ana"}]']), 'none');
});

test('json-pluck rejects bad input', () => {
  assert.throws(() => run(['name', '{"a": 1}']));
});
