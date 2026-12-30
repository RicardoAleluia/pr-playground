import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/first-unique.js';

test('first-unique', () => {
  assert.equal(run(['swiss']), 'w');
  assert.equal(run(['aabb']), 'none');
});
