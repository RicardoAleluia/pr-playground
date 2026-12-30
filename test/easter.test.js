import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/easter.js';

test('easter', () => {
  assert.equal(run(['2024']), '2024-03-31');
  assert.equal(run(['2025']), '2025-04-20');
});

test('easter rejects bad input', () => {
  assert.throws(() => run(['x']));
});
