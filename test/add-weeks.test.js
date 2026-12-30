import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/add-weeks.js';

test('add-weeks', () => {
  assert.equal(run(['2026-12-30', '1']), '2027-01-06');
});

test('add-weeks rejects bad input', () => {
  assert.throws(() => run(['2026-12-30']));
  assert.throws(() => run(['2026-02-30', '1']));
});
