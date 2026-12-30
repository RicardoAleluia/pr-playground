import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/month-start.js';

test('month-start', () => {
  assert.equal(run(['2026-12-30']), '2026-12-01');
});

test('month-start rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
