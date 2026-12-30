import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/long-date.js';

test('long-date', () => {
  assert.equal(run(['2026-12-30']), '30 December 2026');
});

test('long-date rejects bad input', () => {
  assert.throws(() => run(['2026-02-30']));
});
