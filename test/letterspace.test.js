import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/letterspace.js';

test('letterspace', () => {
  assert.equal(run(['wide']), 'w i d e');
});
