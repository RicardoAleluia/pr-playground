import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/uuid-version.js';

test('uuid-version', () => {
  assert.equal(run(['123e4567-e89b-42d3-a456-426614174000']), '4');
});

test('uuid-version rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
