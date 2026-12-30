import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/week-date.js';

test('week-date', () => {
  assert.equal(run(['2026-W53']), '2026-12-28');
  assert.equal(run(['2026-W01']), '2025-12-29');
});

test('week-date rejects bad input', () => {
  assert.throws(() => run(['2025-W53']));
  assert.throws(() => run(['2026']));
});
