import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/add-months.js';

test('add-months', () => {
  assert.equal(run(['2026-01-31', '1']), '2026-02-28');
  assert.equal(run(['2026-01-15', '-2']), '2025-11-15');
});

test('add-months rejects bad input', () => {
  assert.throws(() => run(['2026-01-31']));
});
