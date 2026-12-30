import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-uuid.js';

test('is-uuid', () => {
  assert.equal(run(['123e4567-e89b-12d3-a456-426614174000']), 'yes');
  assert.equal(run(['123e4567']), 'no');
});
