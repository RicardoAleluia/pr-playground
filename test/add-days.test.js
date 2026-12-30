import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/add-days.js';

test('add-days', () => {
  assert.equal(run(['2024-02-28', '2']), '2024-03-01');
  assert.equal(run(['2026-01-01', '-1']), '2025-12-31');
});

test('add-days rejects bad input', () => {
  assert.throws(() => run(['2026-01-01']));
});
