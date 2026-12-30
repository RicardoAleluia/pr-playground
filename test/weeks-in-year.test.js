import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/weeks-in-year.js';

test('weeks-in-year', () => {
  assert.equal(run(['2026']), '53');
  assert.equal(run(['2025']), '52');
});

test('weeks-in-year rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
