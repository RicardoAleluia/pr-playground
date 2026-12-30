import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/base64.js';

test('base64', () => {
  assert.equal(run(['hello']), 'aGVsbG8=');
});
