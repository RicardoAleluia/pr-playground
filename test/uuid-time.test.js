import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/uuid-time.js';

test('uuid-time', () => {
  assert.equal(run(['017f22e2-79b0-7cc3-98c4-dc0c0c07398f']), '2022-02-22T19:22:22.000Z');
});

test('uuid-time rejects bad input', () => {
  assert.throws(() => run(['123e4567-e89b-42d3-a456-426614174000']));
});
