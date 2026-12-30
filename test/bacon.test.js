import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bacon.js';

test('bacon', () => {
  assert.equal(run(['hi']), 'AABBB ABAAA');
});
