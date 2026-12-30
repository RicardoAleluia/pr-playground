import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/months-between.js';

test('months-between', () => {
  assert.equal(run(['2026-01-15', '2026-04-14']), '2');
  assert.equal(run(['2026-01-15', '2026-04-15']), '3');
});

test('months-between rejects bad input', () => {
  assert.throws(() => run(['2026-01-15']));
});
