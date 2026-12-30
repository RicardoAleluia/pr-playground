import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/base64url.js';

test('base64url', () => {
  assert.equal(run(['a?>b']), 'YT8-Yg');
});
