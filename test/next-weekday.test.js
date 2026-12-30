import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/next-weekday.js';

test('next-weekday', () => {
  assert.equal(run(['2026-12-30', 'friday']), '2027-01-01');
  assert.equal(run(['2026-12-30', 'wed']), '2027-01-06');
});

test('next-weekday rejects bad input', () => {
  assert.throws(() => run(['2026-12-30']));
});
