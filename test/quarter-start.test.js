import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/quarter-start.js';

test('quarter-start', () => {
  assert.equal(run(['2026-12-30']), '2026-10-01');
});

test('quarter-start rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
