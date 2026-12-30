import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/year-progress.js';

test('year-progress', () => {
  assert.equal(run(['2026-12-31']), '100.0%');
  assert.equal(run(['2026-07-02']), '50.1%');
});

test('year-progress rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
