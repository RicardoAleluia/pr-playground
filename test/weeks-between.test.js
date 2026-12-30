import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/weeks-between.js';

test('weeks-between', () => {
  assert.equal(run(['2026-01-01', '2026-01-17']), '2 weeks, 2 days');
});

test('weeks-between rejects bad input', () => {
  assert.throws(() => run(['2026-01-01']));
});
