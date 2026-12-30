import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/days-in-month.js';

test('days-in-month', () => {
  assert.equal(run(['2024-02']), '29');
  assert.equal(run(['2026-04']), '30');
});

test('days-in-month rejects bad input', () => {
  assert.throws(() => run(['2026-13']));
});
