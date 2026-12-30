import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/day-of-year.js';

test('day-of-year', () => {
  assert.equal(run(['2024-12-31']), '366');
  assert.equal(run(['2026-01-01']), '1');
});

test('day-of-year rejects bad input', () => {
  assert.throws(() => run(['nope']));
});
