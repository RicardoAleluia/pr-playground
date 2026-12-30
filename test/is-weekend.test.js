import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-weekend.js';

test('is-weekend', () => {
  assert.equal(run(['2027-01-02']), 'yes');
  assert.equal(run(['2026-12-30']), 'no');
});

test('is-weekend rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
