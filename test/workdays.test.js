import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/workdays.js';

test('workdays', () => {
  assert.equal(run(['2026-12-28', '2027-01-03']), '5');
  assert.equal(run(['2026-12-30', '2027-01-04']), '4');
});

test('workdays rejects bad input', () => {
  assert.throws(() => run(['2026-12-28']));
});
