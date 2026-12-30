import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dates-overlap.js';

test('dates-overlap', () => {
  assert.equal(run(['2026-01-01', '2026-01-10', '2026-01-08', '2026-01-20']), '3');
  assert.equal(run(['2026-01-01', '2026-01-02', '2026-02-01', '2026-02-02']), '0');
});

test('dates-overlap rejects bad input', () => {
  assert.throws(() => run(['2026-01-01']));
});
