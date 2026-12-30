import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/base58.js';

test('base58', () => {
  assert.equal(run(['Hello World!']), '2NEpo7TZRRrLZSi2U');
});
