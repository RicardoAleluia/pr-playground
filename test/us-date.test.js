import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/us-date.js';

test('us-date', () => {
  assert.equal(run(['2026-12-30']), '12/30/2026');
});

test('us-date rejects bad input', () => {
  assert.throws(() => run(['30/12/2026']));
});
