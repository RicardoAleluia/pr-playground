import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/days-between.js';

test('days-between', () => {
  assert.equal(run(['2024-02-28', '2024-03-01']), '2');
  assert.equal(run(['2026-01-02', '2026-01-01']), '-1');
});

test('days-between rejects bad input', () => {
  assert.throws(() => run(['2024-01-01']));
});
