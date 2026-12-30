import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/week-start.js';

test('week-start', () => {
  assert.equal(run(['2026-12-30']), '2026-12-28');
  assert.equal(run(['2026-12-28']), '2026-12-28');
});

test('week-start rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
