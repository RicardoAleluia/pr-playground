import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-date.js';

test('is-date', () => {
  assert.equal(run(['2024-02-29']), 'yes');
  assert.equal(run(['2026-02-29']), 'no');
  assert.equal(run(['abc']), 'no');
});
