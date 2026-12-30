import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/trim.js';

test('trim', () => {
  assert.equal(run(['  hello world  ']), 'hello world');
});
