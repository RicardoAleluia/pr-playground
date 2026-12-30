import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-json.js';

test('is-json', () => {
  assert.equal(run(['{"a": 1}']), 'yes');
  assert.equal(run(['{a: 1}']), 'no');
});
