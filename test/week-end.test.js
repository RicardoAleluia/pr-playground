import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/week-end.js';

test('week-end', () => {
  assert.equal(run(['2026-12-30']), '2027-01-03');
  assert.equal(run(['2027-01-03']), '2027-01-03');
});

test('week-end rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
