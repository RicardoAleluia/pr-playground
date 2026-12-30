import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/carnival.js';

test('carnival', () => {
  assert.equal(run(['2026']), '2026-02-17');
  assert.equal(run(['2024']), '2024-02-13');
});

test('carnival rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
