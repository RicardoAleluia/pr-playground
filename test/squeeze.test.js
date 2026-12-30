import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/squeeze.js';

test('squeeze', () => {
  assert.equal(run(['  a   b  ']), 'a b');
});
