import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/quarter.js';

test('quarter', () => {
  assert.equal(run(['2026-12-30']), 'Q4');
  assert.equal(run(['2026-03-31']), 'Q1');
});

test('quarter rejects bad input', () => {
  assert.throws(() => run(['nope']));
});
