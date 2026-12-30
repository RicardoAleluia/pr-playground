import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-type.js';

test('json-type', () => {
  assert.equal(run(['[1,2]']), 'array');
  assert.equal(run(['true']), 'boolean');
});

test('json-type rejects bad input', () => {
  assert.throws(() => run(['{a}']));
});
