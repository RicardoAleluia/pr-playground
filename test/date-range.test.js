import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/date-range.js';

test('date-range', () => {
  assert.equal(run(['2026-12-30', '2027-01-01']), '2026-12-30\n2026-12-31\n2027-01-01');
});

test('date-range rejects bad input', () => {
  assert.throws(() => run(['2026-12-30', '2026-12-29']));
});
