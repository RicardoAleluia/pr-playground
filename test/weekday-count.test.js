import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/weekday-count.js';

test('weekday-count', () => {
  assert.equal(run(['2026-12-01', '2026-12-31', 'thursday']), '5');
  assert.equal(run(['2026-12-30', '2026-12-30', 'mon']), '0');
});

test('weekday-count rejects bad input', () => {
  assert.throws(() => run(['2026-12-01', '2026-12-31']));
});
